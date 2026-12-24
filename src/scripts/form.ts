type Kolom = HTMLInputElement | HTMLTextAreaElement;

function periksa(k: Kolom): boolean {
  const kosong = !k.value.trim();
  const pesan = kosong && k.required ? k.dataset.kosong! : k.validity.typeMismatch || k.validity.patternMismatch ? k.dataset.salah! : '';
  document.getElementById(`g-${k.id}`)!.textContent = pesan;
  if (pesan) k.setAttribute('aria-invalid', 'true'); else k.removeAttribute('aria-invalid');
  return !pesan;
}

export function siapkan(form: HTMLFormElement, kirim: (kolom: Kolom[], kabar: HTMLElement) => void | Promise<void>) {
  form.noValidate = true;
  const kolom = [...form.querySelectorAll<Kolom>('.isian input, .isian textarea')];
  const kabar = form.querySelector<HTMLElement>('[data-kabar]')!;
  // Setelah pernah salah, tandanya hilang begitu isinya benar.
  kolom.forEach((k) => k.addEventListener('input', () => k.hasAttribute('aria-invalid') && periksa(k)));
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    kabar.replaceChildren();
    const salah = kolom.filter((k) => !k.disabled && !periksa(k));
    if (salah.length) salah[0].focus(); else void kirim(kolom, kabar);
  });
}
const tautan = (href: string, teks: string) => Object.assign(document.createElement('a'), { href, textContent: teks });

const pesan = document.querySelector<HTMLFormElement>('.pesan');
if (pesan) {
  const tombol = pesan.querySelector<HTMLButtonElement>('[type=submit]')!;
  let jalan = false;
  siapkan(pesan, async (kolom, kabar) => {
    if (jalan) return;
    const isi = Object.fromEntries(kolom.map((k) => [k.name, k.value.trim()]));
    const { url, wa, email } = pesan.dataset;
    jalan = true;
    tombol.setAttribute('aria-disabled', 'true'); tombol.textContent = 'Mengirim…';
    let berhasil = false;
    try {
      if (url) berhasil = (await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(isi), signal: AbortSignal.timeout(15000) })).ok;
    } catch {}
    jalan = false;
    tombol.removeAttribute('aria-disabled'); tombol.textContent = 'Kirim pesan';
    if (berhasil) {
      pesan.reset();
      kabar.append('Pesanmu sudah terkirim. Kami balas lewat email.');
    } else {
      const teks = `${isi.pesan}\n\n${isi.nama}\n${isi.email}`;
      kabar.append(
        url ? 'Pesanmu belum terkirim. Tulisanmu masih ada, coba lagi atau kirim lewat ' : 'Form ini belum tersambung, jadi pesanmu belum terkirim. Tulisanmu masih ada. Kirim lewat ',
        tautan(`${wa}?text=${encodeURIComponent(`${isi.subjek}\n\n${teks}`)}`, 'WhatsApp'), ' atau ',
        tautan(`mailto:${email}?subject=${encodeURIComponent(isi.subjek)}&body=${encodeURIComponent(teks)}`, 'email'), '.',
      );
    }
    kabar.focus();
  });
}

const masuk = document.querySelector<HTMLFormElement>('[data-masuk]');
if (masuk) siapkan(masuk, (kolom, kabar) => {
  kolom[1].value = '';
  kabar.append('Halaman ini belum tersambung ke akunmu, dan kata sandimu tidak dikirim ke mana pun. ', tautan(masuk.dataset.login!, 'Masuk lewat toko Servermikro'), '.');
  kabar.focus();
});
