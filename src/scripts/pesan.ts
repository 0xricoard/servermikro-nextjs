import { angkaHarga, paketServer, panel, rupiah, type Jenis } from '../data/pesan';
import { siapkan } from './form';
import { baca, bacaAkhir, jumlahkan, rinci, tulis, tulisAkhir, type Layanan } from './keranjang';

const cari = <T extends Element = HTMLElement>(s: string, dalam: ParentNode = document) => dalam.querySelector<T>(s);
function buat<K extends keyof HTMLElementTagNameMap>(tag: K, isi: Partial<HTMLElementTagNameMap[K]> = {}, ...anak: (Node | string)[]) {
  const e = Object.assign(document.createElement(tag), isi); e.append(...anak); return e;
}
const TAK_TERSIMPAN = 'Browsermu menolak menyimpan keranjang. Coba matikan mode privat, lalu ulangi.';

// Halaman pesan: total dan ringkasan ikut pilihan.
const pesan = cari<HTMLFormElement>('[data-pesan]');
if (pesan) {
  const jenis = pesan.dataset.pesan as Jenis;
  const nilai = (n: string) => cari<HTMLInputElement>(`input[name="${n}"]:checked`, pesan)!.value;
  const pilih = (n: string, v: string | number) => { const r = cari<HTMLInputElement>(`input[name="${n}"][value="${v}"]`, pesan); if (r) r.checked = true; };
  const tulisKe = (k: string, isi: string) => { const e = cari(`[data-ringkas="${k}"]`, pesan)!; if (e.textContent !== isi) e.textContent = isi; };
  const domain = cari<HTMLInputElement>('#sendiri', pesan), gratis = cari<HTMLInputElement>('#gratis', pesan);
  const segarkan = () => {
    let harga: number;
    if (jenis === 'hosting') {
      const p = nilai('panel'), b = panel.find((x) => x.nama === p)!.baris[Number(nilai(`paket-${p}`))];
      pesan.querySelectorAll<HTMLFieldSetElement>('[data-kelompok]').forEach((k) => { k.hidden = k.disabled = k.dataset.kelompok !== p; });
      pesan.querySelectorAll<HTMLElement>('[data-alamat]').forEach((k) => { k.hidden = cari<HTMLInputElement>('input', k)!.disabled = k.dataset.alamat !== nilai('alamat'); });
      tulisKe('paket', `${p} ${b[0]}`); tulisKe('alamat', nilai('alamat') === 'gratis' ? 'Gratis' : 'Domain sendiri');
      harga = angkaHarga(b[2]);
    } else {
      const b = paketServer[Number(nilai('paket-server'))];
      tulisKe('paket', `${b[0]}, RAM ${b[1]}`); tulisKe('sistem', nilai('sistem')); tulisKe('lokasi', nilai('lokasi'));
      harga = angkaHarga(b[4]);
    }
    const t = cari('[data-total]', pesan)!, baru = rupiah(harga);
    if (t.textContent !== baru) t.textContent = baru;
  };
  const cek = new URLSearchParams(location.search);
  const lama = baca().find((l) => l.id === cek.get('ubah') && l.jenis === jenis);
  if (lama) {
    if (lama.jenis === 'hosting') { pilih('panel', lama.panel); pilih(`paket-${lama.panel}`, lama.paket); pilih('alamat', lama.gratis ? 'gratis' : 'sendiri'); (lama.gratis ? gratis : domain)!.value = lama.alamat; }
    else { pilih('paket-server', lama.paket); pilih('sistem', lama.sistem); pilih('lokasi', lama.lokasi); }
    cari('[type=submit]', pesan)!.textContent = 'Simpan perubahan';
  } else if (jenis === 'hosting') {
    const p = panel.find((x) => x.nama.toLowerCase() === cek.get('panel')); if (p) pilih('panel', p.nama);
  }
  pesan.addEventListener('change', (e) => {
    const r = e.target as HTMLInputElement;
    // Ganti panel: posisi paketnya ikut, jadi pilihanmu nggak balik ke awal.
    if (r.name === 'panel') { const lain = panel.find((x) => x.nama !== r.value)!.nama; pilih(`paket-${r.value}`, nilai(`paket-${lain}`)); }
    segarkan();
  });
  // Orang sering menempel alamat lengkap. Dirapikan dulu sebelum diperiksa.
  const rapikan = () => {
    if (gratis) gratis.value = gratis.value.trim().toLowerCase().replace(/\.mikrosite\.web\.id$/, '');
    if (domain) domain.value = domain.value.trim().toLowerCase().replace(/^https?:\/\//, '').replace(/^www\./, '').replace(/\/.*$/, '');
  };
  [gratis, domain].forEach((k) => k?.addEventListener('change', rapikan));
  pesan.addEventListener('submit', rapikan, { capture: true });
  segarkan();
  siapkan(pesan, (_, kabar) => {
    const isi = baca(), id = lama?.id ?? `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
    let baru: Layanan;
    if (jenis === 'hosting') {
      const p = nilai('panel'), g = nilai('alamat') === 'gratis';
      baru = { id, jenis, panel: p, paket: Number(nilai(`paket-${p}`)), gratis: g, alamat: (g ? gratis : domain)!.value };
      const alamat = rinci(baru).isi;
      if (isi.some((l) => l.id !== id && l.jenis === 'hosting' && rinci(l).isi === alamat)) { kabar.append(`${alamat} sudah ada di `, buat('a', { href: '/keranjang' }, 'keranjangmu'), '.'); kabar.focus(); return; }
    } else baru = { id, jenis, paket: Number(nilai('paket-server')), sistem: nilai('sistem'), lokasi: nilai('lokasi') };
    const ke = isi.findIndex((l) => l.id === id);
    if (ke < 0) isi.push(baru); else isi[ke] = baru;
    if (tulis(isi)) location.assign('/keranjang'); else { kabar.append(TAK_TERSIMPAN); kabar.focus(); }
  });
}

const kosongan = cari('[data-kosongan]');
const rincian = (dalam: ParentNode, isi: Layanan[]) => {
  cari('[data-rincian]', dalam)!.replaceChildren(...isi.map((l) => { const r = rinci(l); return buat('div', {}, buat('dt', {}, r.nama), buat('dd', {}, rupiah(r.harga))); }));
  dalam.querySelectorAll('[data-total]').forEach((t) => (t.textContent = rupiah(jumlahkan(isi))));
};

const keranjang = cari('[data-keranjang]');
if (keranjang) {
  const batal = cari('[data-batal]')!, suara = cari('[data-suara]')!, daftar = cari('[data-daftar]', keranjang)!;
  let hilang: { l: Layanan; ke: number } | undefined;
  const gambar = () => {
    const isi = baca();
    keranjang.hidden = !isi.length; kosongan!.hidden = !!isi.length;
    rincian(keranjang, isi);
    daftar.replaceChildren(...isi.map((l) => {
      const r = rinci(l), beda = buat('span', { className: 'baca' }, ` ${r.nama}, ${r.isi}`);
      const hapus = buat('button', { type: 'button' }, 'Hapus', beda.cloneNode(true));
      hapus.addEventListener('click', () => {
        const kini = baca(), ke = kini.findIndex((x) => x.id === l.id);
        if (ke < 0) return gambar();
        hilang = { l: kini[ke], ke }; kini.splice(ke, 1); tulis(kini); gambar();
        cari('span', batal)!.textContent = `${r.nama} dihapus.`; batal.hidden = false;
        suara.textContent = `${r.nama} dihapus. ${kini.length ? `Total sekarang ${rupiah(jumlahkan(kini))} per bulan.` : 'Keranjangmu kosong.'}`;
        cari('button', batal)!.focus();
      });
      return buat('li', {}, buat('div', {}, buat('h2', {}, r.nama), buat('p', {}, r.isi)), buat('strong', {}, rupiah(r.harga)),
        buat('div', { className: 'layanan__aksi' }, buat('a', { href: `${r.href}?ubah=${encodeURIComponent(l.id)}` }, 'Ubah', beda), hapus));
    }));
  };
  cari('button', batal)!.addEventListener('click', () => {
    if (!hilang) return;
    const isi = baca(); isi.splice(hilang.ke, 0, hilang.l); tulis(isi); gambar();
    batal.hidden = true; suara.textContent = `${rinci(hilang.l).nama} ada lagi di keranjang.`;
    cari('a', daftar.children[Math.min(hilang.ke, daftar.children.length - 1)])!.focus(); hilang = undefined;
  });
  gambar();
  addEventListener('storage', gambar);
  addEventListener('pageshow', (e) => e.persisted && gambar());
  siapkan(cari<HTMLFormElement>('[data-kupon]')!, (_, kabar) => { kabar.append('Kupon belum tersambung di pratinjau ini, jadi totalnya belum berubah.'); kabar.focus(); });
}

const bayar = cari<HTMLFormElement>('[data-bayar]');
if (bayar) {
  const gambar = () => { const isi = baca(); bayar.hidden = !isi.length; kosongan!.hidden = !!isi.length; rincian(bayar, isi); };
  gambar();
  addEventListener('storage', gambar);
  addEventListener('pageshow', (e) => e.persisted && gambar());
  // Isian cuma diperiksa lalu dibuang. Tidak ada yang dikirim, disimpan, atau ditagih.
  siapkan(bayar, (kolom, kabar) => {
    const isi = baca();
    if (!isi.length) return gambar();
    if (!tulisAkhir(isi)) { kabar.append(TAK_TERSIMPAN); kabar.focus(); return; }
    kolom.forEach((k) => (k.value = ''));
    tulis([]);
    location.assign('/selesai');
  });
}

const selesai = cari('[data-selesai]');
if (selesai) {
  const isi = bacaAkhir();
  selesai.hidden = !isi.length; kosongan!.hidden = !!isi.length;
  cari('[data-daftar]', selesai)!.replaceChildren(...isi.map((l) => { const r = rinci(l); return buat('li', {}, buat('div', {}, buat('h2', {}, r.nama), buat('p', {}, r.isi)), buat('span', { className: 'layanan__status' }, r.siap)); }));
}
