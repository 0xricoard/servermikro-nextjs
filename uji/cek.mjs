// Cek otomatis ke hasil build. Pakai: node uji/cek.mjs [axe|tautan|keyboard|form|pesan|tahan|kontras] (kosong = semua)
import { chromium } from 'playwright-core';
import { readFileSync } from 'node:fs';
import sharp from 'sharp';
const D = process.env.URL_UJI ?? 'http://localhost:4400';
// Halaman pesan, keranjang, bayar, selesai, masuk, dan halaman legal ditahan (src/pages/_*.astro), jadi tidak dites.
const HAL = process.env.HAL ? process.env.HAL.split(',') : ['', 'tentang', 'website', 'hosting', 'server', 'testimoni', 'kontak', '404'];
const HP = { viewport: { width: 360, height: 780 }, isMobile: true, hasTouch: true }, LAPTOP = { viewport: { width: 1280, height: 800 } };
const b = await chromium.launch({ channel: 'chrome' });
let gagal = 0, lolos = 0;
const cek = (nama, ok, detail = '') => { ok ? lolos++ : (gagal++, console.log('GAGAL', nama, detail)); };
// Halaman keranjang, bayar, dan selesai dites dengan isi contoh. Akhiran ?kosong berarti tanpa isi.
const CONTOH = [{ id: 'a', jenis: 'rdp', paket: 1, sistem: 'Windows Server 2022', lokasi: 'Ohio' }, { id: 'b', jenis: 'hosting', panel: 'cPanel', paket: 2, gratis: true, alamat: 'namausahamu' }];
const isi = (p, h) => /^(keranjang|bayar|selesai)$|\?isi/.test(h) && p.addInitScript((c) => { if (sessionStorage.getItem('uji')) return; sessionStorage.setItem('uji', 1); localStorage.setItem('servermikro-keranjang', c); sessionStorage.setItem('servermikro-pratinjau', c); }, JSON.stringify(CONTOH));
const buka = async (h, opsi = LAPTOP) => { const p = await b.newPage(opsi); await isi(p, h); await p.goto(`${D}/${h}`); return p; };
const tunggu = (p, ms) => p.waitForTimeout(ms);

const uji = {
  async axe() {
    const src = readFileSync('node_modules/axe-core/axe.min.js', 'utf8'); let ragu = {};
    const jalan = async (p, nama) => {
      await p.evaluate(src);
      const r = await p.evaluate(() => axe.run(document, { runOnly: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'] }));
      cek(`axe ${nama}`, !r.violations.length, JSON.stringify(r.violations.map((v) => [v.id, v.impact, v.nodes.map((n) => n.target.join(' ')).slice(0, 3)])));
      r.incomplete.forEach((v) => (ragu[v.id] = (ragu[v.id] ?? 0) + v.nodes.length));
    };
    for (const h of HAL) for (const [n, o] of [['hp', HP], ['laptop', LAPTOP]]) {
      const p = await buka(h, o); await tunggu(p, 1600); await jalan(p, `/${h} ${n}`);
      if (h === '' && n === 'hp') { await p.click('.kepala > .buka-menu'); await tunggu(p, 400); await jalan(p, 'menu terbuka'); }
      if (['kontak', 'masuk', 'bayar', 'pesan-hosting'].includes(h)) { await p.click('form [type=submit]'); await tunggu(p, 350); await jalan(p, `/${h} ${n} galat form`); }
      await p.close();
    }
    console.log('axe tidak bisa memutuskan (dicek terpisah):', JSON.stringify(ragu));
  },
  async tautan() {
    const semua = new Map();
    for (const h of HAL) { const p = await buka(h); for (const a of await p.$$eval('a[href]', (x) => x.map((e) => e.href))) semua.set(a, [...(semua.get(a) ?? []), `/${h}`]); await p.close(); }
    const luar = [];
    for (const [u, dari] of semua) {
      if (u.startsWith(D)) { const r = await fetch(u); const id = new URL(u).hash.slice(1); cek(`tautan ${u}`, r.ok && (!id || (await r.text()).includes(`id="${id}"`)), `${r.status} dari ${dari[0]}`); }
      else if (u.startsWith('http')) luar.push(u); else cek(`tautan ${u}`, u === 'mailto:support@servermikro.com', u);
    }
    await Promise.all(luar.map(async (u) => { try { const r = await fetch(u, { headers: { 'User-Agent': 'Mozilla/5.0' }, signal: AbortSignal.timeout(20000) }); const t = (await r.text()).match(/<title>([^<]*)/)?.[1]?.trim(); console.log(r.status, u, '|', t); } catch (e) { console.log('?', u, e.name); } }));
    const r = await fetch(`${D}/halaman-ngawur`); cek('404', r.status === 404 && (await r.text()).includes('Halaman ini nggak ada'), r.status);
  },
  async keyboard() {
    for (const h of HAL) for (const [n, o] of [['hp', HP], ['laptop', LAPTOP]]) {
      const p = await buka(h, o); await tunggu(p, 1600);
      const jumlah = await p.evaluate(() => [...document.querySelectorAll('a[href],button,input,textarea,summary')].filter((e) => e.checkVisibility() && !e.closest('[inert]') && e.tabIndex >= 0 && (e.type !== 'radio' || e.checked)).length);
      const dapat = [];
      for (let i = 0; i < jumlah + 3; i++) {
        await p.keyboard.press('Tab'); await tunggu(p, 220);
        const f = await p.evaluate(() => { const e = document.activeElement; if (!e || e === document.body) return null; const r = e.getBoundingClientRect(), s = getComputedStyle(e); e.dataset.ke ??= 'x' + Math.random(); const w = e.matches('.slider__rel') ? e.closest('.slider').querySelector('[data-teks]') : e.matches('[type=checkbox],[type=radio]') ? e.closest('label') : e; const nyala = getComputedStyle(w).backgroundColor; return { id: e.dataset.ke, nama: (e.ariaLabel || e.textContent || e.id).trim().slice(0, 30), garis: !(getComputedStyle(w).color === 'rgb(255, 255, 255)' && nyala === 'rgb(255, 255, 255)') && (nyala.match(/[\d.]+/g)[3] ?? '1') !== '0' && ['255, 255, 255', '107, 136, 255', '31, 75, 255'].some((c) => nyala.includes(c)), tanpaGaris: s.outlineColor === 'rgba(0, 0, 0, 0)' || s.outlineStyle === 'none', layar: r.bottom > 0 && r.top < innerHeight && r.width > 0 }; });
        if (!f) break; if (dapat.some((d) => d.id === f.id)) break; dapat.push(f);
      }
      cek(`tab /${h} ${n} semua kena`, dapat.length >= jumlah, `${dapat.length}/${jumlah}`);
      cek(`tab /${h} ${n} fokus kelihatan`, dapat.every((d) => d.garis), dapat.filter((d) => !d.garis).map((d) => d.nama).join());
      cek(`tab /${h} ${n} tanpa outline`, dapat.every((d) => d.tanpaGaris), dapat.filter((d) => !d.tanpaGaris).map((d) => d.nama).join());
      cek(`tab /${h} ${n} kelihatan`, dapat.every((d) => d.layar), dapat.filter((d) => !d.layar).map((d) => d.nama).join());
      await p.close();
    }
    let p = await buka('', LAPTOP); await tunggu(p, 1500);
    await p.keyboard.press('Tab'); await p.keyboard.press('Enter');
    cek('lompat ke isi', await p.evaluate(() => location.hash.length > 1 && !!document.querySelector(location.hash)));
    const teks = () => p.locator('[data-teks]').textContent();
    cek('slider awal', (await teks()).includes('Selasar Kayu'), await teks());
    await p.focus('[data-maju]'); await p.keyboard.press('Enter'); await tunggu(p, 1200); cek('slider maju', (await teks()).includes('Studio Keramik'), await teks());
    await p.focus('[data-mundur]'); await p.keyboard.press('Enter'); await tunggu(p, 1200); await p.keyboard.press('Enter'); await tunggu(p, 1200); cek('slider mundur', (await teks()).includes('kedai kopi'), await teks());
    await p.close();
    p = await buka('', HP); await tunggu(p, 1500);
    await p.focus('.kepala > .buka-menu'); await p.keyboard.press('Enter'); await tunggu(p, 400);
    cek('menu buka, fokus masuk', await p.evaluate(() => !!document.activeElement.closest('#panel-menu') && document.querySelector('main').inert));
    let keluar = false; for (let i = 0; i < 14; i++) { await p.keyboard.press('Tab'); keluar ||= await p.evaluate(() => document.activeElement !== document.body && !document.activeElement.closest('#panel-menu')); }
    cek('fokus tetap di menu', !keluar);
    await p.keyboard.press('Escape'); await tunggu(p, 400);
    cek('Esc menutup, fokus kembali', await p.evaluate(() => document.activeElement.matches('.kepala > .buka-menu') && !document.querySelector('main').inert));
    await p.click('.kepala > .buka-menu'); await tunggu(p, 300); await p.click('#panel-menu a[href="/hosting"]'); await p.waitForURL('**/hosting'); cek('tautan menu jalan', true); await p.close();
    p = await buka('hosting'); await p.focus('summary'); await p.keyboard.press('Enter'); cek('FAQ bisa ditutup', !(await p.evaluate(() => document.querySelector('details').open))); await p.close();
  },
  async form() {
    const p = await buka('kontak'); const keluar = []; p.on('request', (r) => { if (!r.url().startsWith(D)) keluar.push(r.url()); });
    const kabar = () => p.locator('[data-kabar]').textContent(); const kirim = () => p.click('.pesan [type=submit]');
    await kirim(); cek('kosong: 4 galat', (await p.$$('[aria-invalid=true]')).length === 4); cek('kosong: fokus ke nama', await p.evaluate(() => document.activeElement.id === 'nama'));
    await p.fill('#nama', 'Uji'); await p.fill('#email', 'salah'); await p.fill('#subjek', 'Tanya'); await p.fill('#pesan', 'Halo & tes');
    await kirim(); cek('email salah', (await p.textContent('#g-email')).includes('belum lengkap') && (await p.$$('[aria-invalid=true]')).length === 1);
    await p.fill('#email', 'uji@contoh.id'); cek('galat hilang saat benar', !(await p.$('[aria-invalid=true]')));
    await kirim(); await tunggu(p, 200); cek('belum tersambung: jujur', (await kabar()).includes('belum tersambung') && (await p.inputValue('#pesan')) === 'Halo & tes');
    cek('WA terisi', (await p.getAttribute('[data-kabar] a', 'href')).includes(encodeURIComponent('Halo & tes')));
    let mode = 'ok', jumlah = 0, badan;
    await p.route('https://penerima.uji/**', async (r) => { jumlah++; badan = r.request().postData(); await tunggu(p, 600); mode === 'putus' ? r.abort() : r.fulfill({ status: mode === 'ok' ? 200 : 500, headers: { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*' }, body: '{}' }); });
    await p.evaluate(() => (document.querySelector('.pesan').dataset.url = 'https://penerima.uji/kirim'));
    for (mode of ['500', 'putus']) { await kirim(); await tunggu(p, 1700); cek(`gagal ${mode}`, (await kabar()).includes('belum terkirim') && (await p.inputValue('#nama')) === 'Uji', await kabar()); }
    mode = 'ok'; jumlah = 0; await kirim(); await tunggu(p, 100);
    cek('status mengirim', (await p.textContent('.pesan [type=submit]')).includes('Mengirim')); await p.locator('.pesan [type=submit]').click({ force: true }); await tunggu(p, 1700);
    cek('klik dua kali cuma sekali kirim', JSON.parse(badan || '{}').pesan === 'Halo & tes' && jumlah === 1, `${jumlah} ${badan}`);
    cek('berhasil', (await kabar()).includes('sudah terkirim') && (await p.inputValue('#pesan')) === '', await kabar());
    cek('fokus ke kabar', await p.evaluate(() => document.activeElement.matches('[data-kabar]'))); await p.close();
    const m = await buka('masuk'); const kirimM = []; m.on('request', (r) => kirimM.push(r.url()));
    await m.click('form [type=submit]'); cek('masuk kosong', (await m.$$('[aria-invalid=true]')).length === 2);
    await m.fill('#email', 'uji@contoh.id'); await m.fill('#sandi', 'rahasia-uji'); kirimM.length = 0; await m.click('form [type=submit]'); await tunggu(m, 500);
    cek('masuk: sandi tak dikirim atau disimpan', !kirimM.length && !m.url().includes('rahasia') && (await m.inputValue('#sandi')) === '' && !(await m.evaluate(() => JSON.stringify(localStorage) + JSON.stringify(sessionStorage) + document.cookie)).includes('rahasia'), kirimM.join());
    cek('masuk: pesan jujur', (await m.textContent('[data-kabar]')).includes('belum tersambung')); await m.close();
    cek('tidak ada permintaan ke luar', keluar.every((u) => u.startsWith('https://penerima.uji')), keluar.join());
  },
  async pesan() {
    // Alur lengkap seperti pengunjung: Beranda, Server, Pesan, Keranjang, Bayar, Selesai.
    for (const [n, o] of [['hp', HP], ['laptop', LAPTOP]]) {
      const p = await buka('', o); const keluar = [], rusak = []; p.on('request', (r) => { if (!r.url().startsWith(D) || r.method() !== 'GET') keluar.push(r.url()); }); p.on('pageerror', (e) => rusak.push(String(e)));
      const total = () => p.locator('[data-total]').first().textContent(), pilih = (t) => p.locator('.pilih', { hasText: t }).filter({ visible: true }).first().click();
      const ke = (u) => p.waitForURL(`**/${u}`);
      await p.click('a:text-is("Lihat harga")'); await ke('hosting#harga'); cek(`${n} Lihat harga: tabel kelihatan`, await p.evaluate(() => { const r = document.querySelector('.tabel').getBoundingClientRect(); return r.top < innerHeight && r.bottom > 0; }));
      cek(`${n} harga lain terjangkau`, await p.locator('.harga-lain a[href="/website#harga"]').isVisible() && await p.locator('.harga-lain a[href="/server"]').isVisible());
      await p.goto(`${D}/server`); await p.click('a:text-is("Pesan RDP Windows")'); await ke('pesan-rdp-windows');
      cek(`${n} rdp awal`, (await total()) === 'Rp120.000'); await pilih('6 CPU'); cek(`${n} rdp total ikut`, (await total()) === 'Rp190.000'); await pilih('Windows Server 2019'); await pilih('Texas');
      cek(`${n} rdp ringkasan`, (await p.locator('.rincian').innerText()).replace(/\s+/g, ' ').includes('6 CPU, RAM 16 GB Versi Windows Windows Server 2019 Lokasi Texas'), await p.locator('.rincian').innerText());
      await p.click('[type=submit]'); await ke('keranjang'); cek(`${n} isi keranjang`, (await p.locator('.layanan').innerText()).includes('6 CPU, RAM 16 GB, Windows Server 2019, Texas') && (await total()) === 'Rp190.000');
      await p.click('a:text-is("Tambah layanan lain")'); await ke('hosting#harga'); await p.click('a:text-is("Pilih DirectAdmin")'); await ke('pesan-hosting?panel=directadmin');
      cek(`${n} DirectAdmin terpilih`, await p.isChecked('[value=DirectAdmin]') && (await total()) === 'Rp30.000'); await pilih('30 GB'); cek(`${n} DirectAdmin 30 GB`, (await total()) === 'Rp105.000');
      await p.click('[type=submit]'); cek(`${n} alamat kosong ditolak`, (await p.textContent('#g-gratis')).includes('Isi nama') && p.url().includes('pesan-hosting'));
      await p.fill('#gratis', 'toko kopi!'); await p.click('[type=submit]'); cek(`${n} alamat ngawur ditolak`, (await p.textContent('#g-gratis')).includes('Pakai huruf'));
      await pilih('Domain sendiri'); await p.fill('#sendiri', 'https://www.Kopi-Uji.com/menu'); await p.click('[type=submit]'); await ke('keranjang');
      cek(`${n} dua layanan`, (await p.locator('.layanan').innerText()).includes('kopi-uji.com') && !(await p.locator('.layanan').innerText()).includes('www.') && (await total()) === 'Rp295.000', await total());
      await p.reload(); cek(`${n} isi bertahan`, (await p.locator('.layanan li').count()) === 2);
      await p.locator('.layanan li').nth(1).locator('a').click(); await p.waitForURL('**/pesan-hosting?ubah=*'); cek(`${n} ubah: pilihan lama kepasang`, await p.isChecked('[value=DirectAdmin]') && await p.isChecked('[name="paket-DirectAdmin"][value="4"]') && (await p.inputValue('#sendiri')) === 'kopi-uji.com' && (await p.textContent('[type=submit]')) === 'Simpan perubahan');
      await pilih('cPanel'); await pilih('1 GB'); await p.click('[type=submit]'); await ke('keranjang'); cek(`${n} ubah tersimpan, tidak dobel`, (await p.locator('.layanan li').count()) === 2 && (await total()) === 'Rp205.000', await total());
      await p.goto(`${D}/pesan-hosting`); await pilih('Domain sendiri'); await p.fill('#sendiri', 'kopi-uji.com'); await p.click('[type=submit]'); await tunggu(p, 200); cek(`${n} alamat dobel ditolak`, (await p.textContent('[data-kabar]')).includes('sudah ada'));
      await p.goto(`${D}/keranjang`); await p.locator('.layanan button').first().click(); cek(`${n} hapus`, (await p.locator('.layanan li').count()) === 1 && (await total()) === 'Rp15.000' && await p.evaluate(() => document.activeElement.textContent === 'Kembalikan'));
      await p.click('[data-batal] button'); cek(`${n} kembalikan`, (await p.locator('.layanan li').count()) === 2 && (await p.locator('.layanan li').first().innerText()).includes('RDP'));
      await p.fill('#kupon', 'HEMAT'); await p.click('[data-kupon] button'); cek(`${n} kupon jujur`, (await p.textContent('[data-kupon] [data-kabar]')).includes('belum tersambung') && (await total()) === 'Rp205.000');
      await p.click('a:text-is("Lanjut bayar")'); await ke('bayar'); cek(`${n} tanda pratinjau`, (await p.textContent('.pratinjau')).includes('Nggak ada uang'));
      await p.click('[type=submit]'); cek(`${n} bayar kosong: 4 galat`, (await p.$$('[aria-invalid=true]')).length === 4);
      await p.fill('#nama', 'Uji Rahasia'); await p.fill('#wa', '123'); await p.fill('#email', 'uji-rahasia@contoh.id'); await p.fill('#sandi', 'sandi-rahasia'); await p.click('[type=submit]'); cek(`${n} nomor ngawur ditolak`, (await p.textContent('#g-wa')).includes('belum pas'));
      for (const no of ['0812 3456 7890', '+62 812-3456-7890', '0895-3659-06433']) { await p.fill('#wa', no); cek(`${n} nomor ${no}`, await p.evaluate(() => document.querySelector('#wa').validity.valid)); }
      await pilih('Transfer bank'); await p.click('[type=submit]'); await ke('selesai');
      cek(`${n} selesai jujur`, (await p.locator('main').innerText()).includes('Belum ada uang yang dibayar') && (await p.locator('.layanan li').count()) === 2 && !(await p.locator('main').innerText()).includes('Pembayaran diterima'));
      cek(`${n} data diri tidak disimpan`, !/rahasia|0895|812/i.test(await p.evaluate(() => JSON.stringify({ ...localStorage }) + JSON.stringify({ ...sessionStorage }) + document.cookie + location.href)));
      await p.goto(`${D}/keranjang`); cek(`${n} keranjang kosong sesudahnya`, await p.locator('[data-kosongan]').isVisible() && !(await p.locator('[data-keranjang]').isVisible()));
      await p.evaluate(() => localStorage.setItem('servermikro-keranjang', '[{"id":"x","jenis":"rdp","paket":99},7,{"id":"y","jenis":"hosting","panel":"<b>","paket":0}]')); await p.reload(); cek(`${n} simpanan rusak aman`, await p.locator('[data-kosongan]').isVisible());
      cek(`${n} tidak ada kiriman ke luar`, !keluar.length, keluar.join()); cek(`${n} tidak ada galat skrip`, !rusak.length, rusak.join()); await p.close();
    }
  },
  async tahan() {
    const lebih = (p) => p.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    for (const h of HAL) {
      let p = await buka(h, { viewport: { width: 320, height: 256 } }); await tunggu(p, 200); cek(`zoom 400% /${h}`, (await lebih(p)) <= 0, await lebih(p));
      await p.addStyleTag({ content: '*{line-height:1.5!important;letter-spacing:.12em!important;word-spacing:.16em!important}p{margin-bottom:2em!important}' });
      await p.setViewportSize({ width: 375, height: 700 }); await tunggu(p, 100);
      const potong = await p.evaluate(() => [...document.querySelectorAll('main :is(h1,h2,h3,p,a,td,th,dd,button)')].filter((e) => { const r = e.getBoundingClientRect(); return r.width > 2 && !e.closest('.peramban,.slider__rel,.baca,thead') && (r.right > innerWidth + 1 || (e.scrollWidth > e.clientWidth + 2 && getComputedStyle(e).display !== 'inline')); }).map((e) => e.textContent.trim().slice(0, 30)));
      cek(`jarak huruf longgar /${h}`, !potong.length, potong.join(' | ')); await p.close();
      const c = await b.newContext({ ...LAPTOP, javaScriptEnabled: false }); p = await c.newPage(); await p.goto(`${D}/${h}`); await tunggu(p, 1700);
      const teks = await p.locator('h1').isVisible() && await p.locator('main').innerText(); cek(`tanpa JavaScript /${h}`, teks && teks.length > 40); await c.close();
      p = await b.newPage({ ...LAPTOP, reducedMotion: 'reduce' }); await isi(p, h); await p.goto(`${D}/${h}`); await tunggu(p, 500);
      const a1 = await p.screenshot(), anim = await p.evaluate(() => document.getAnimations().filter((a) => a.playState === 'running').length); await tunggu(p, 900);
      cek(`gerak dikurangi: diam /${h}`, a1.equals(await p.screenshot()) && !anim, `anim ${anim}`); await p.close();
    }
    const p = await buka(''); await tunggu(p, 1700); const klip = { clip: { x: 0, y: 100, width: 1280, height: 600 } };
    const x = await p.screenshot(klip); await tunggu(p, 1500); cek('cahaya bergerak', !x.equals(await p.screenshot(klip)));
    await p.click('[data-gerak]'); await p.evaluate(() => scrollTo(0, 0)); await tunggu(p, 1500); const y = await p.screenshot(klip); await tunggu(p, 1200);
    cek('tombol menghentikan gerak', y.equals(await p.screenshot(klip))); cek('teks tombol ganti', (await p.textContent('[data-gerak]')).includes('Jalankan'));
    await p.evaluate(() => scrollTo(0, 0)); await tunggu(p, 300); await p.mouse.move(640, 400); await p.mouse.wheel(0, 900); const jejak = []; for (let i = 0; i < 6; i++) { await tunggu(p, 60); jejak.push(await p.evaluate(() => Math.round(scrollY))); }
    await tunggu(p, 900); const turun = await p.evaluate(() => scrollY); await p.mouse.wheel(0, -500); await tunggu(p, 1200); const naik = await p.evaluate(() => scrollY);
    cek('scroll halus', new Set(jejak).size > 3 && Math.abs(turun - 900) < 5 && Math.abs(naik - 400) < 5, `${jejak} ${turun} ${naik}`); await p.close();
  },
  async kontras() {
    // Animasi dipercepat ±6x supaya banyak posisi cahaya ikut terukur. Tiap teks dibandingkan dengan piksel latar paling terang di belakangnya.
    const L = Float64Array.from({ length: 256 }, (_, v) => ((v /= 255) <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
    const lum = (c) => { const f = c.map((v) => L[Math.round(v)]); return 0.2126 * f[0] + 0.7152 * f[1] + 0.0722 * f[2]; };
    const rasio = (a, c) => { const [x, y] = [lum(a), lum(c)].sort((m, n) => n - m); return (x + 0.05) / (y + 0.05); };
    const rendah = new Map(); let terukur = 0;
    for (const h of HAL) for (const [n, o] of [['hp', HP], ['laptop', LAPTOP]].filter(([x]) => !process.env.LAYAR || x === process.env.LAYAR)) {
      const p = await b.newPage({ ...o, deviceScaleFactor: 1 });
      await p.addInitScript(() => { const r = requestAnimationFrame.bind(window), n = performance.now.bind(performance); performance.now = () => n() * 7; window.requestAnimationFrame = (f) => r((t) => f(t * 7)); }); await isi(p, h);
      await p.goto(`${D}/${h}`); await p.addStyleTag({ content: '.peramban--putar .lapis{animation:none!important}' }); /* teksnya ikut bergeser bareng fotonya */ const t = await p.evaluate(() => document.documentElement.scrollHeight); await p.setViewportSize({ width: o.viewport.width, height: t }); await tunggu(p, 1700);
      if (['kontak', 'masuk', 'bayar', 'pesan-hosting'].includes(h)) await p.evaluate(() => document.querySelector('form').requestSubmit()); await tunggu(p, 350);
      const teks = await p.evaluate(() => { const out = []; const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
        while (w.nextNode()) { const e = w.currentNode.parentElement; if (!w.currentNode.data.trim() || !e.checkVisibility({ opacityProperty: true }) || e.closest('.baca,.lompat,script,style,noscript,.slider__rel [data-kartu]:not([data-aktif]),.peramban--putar .lapis + .lapis,[data-hitung]')) continue; if (e.closest('thead') && getComputedStyle(e.closest('thead')).position === 'absolute') continue; const s = getComputedStyle(e), g = document.createRange(); if (s.clipPath === 'inset(50%)') continue; g.selectNodeContents(w.currentNode);
          for (const r of g.getClientRects()) if (r.width > 3) out.push({ i: w.currentNode.data.trim().slice(0, 30), w: s.color.match(/[\d.]+/g).map(Number), besar: parseFloat(s.fontSize) >= 24 || (parseFloat(s.fontSize) >= 18.66 && s.fontWeight >= 700), r: [r.x, r.y, r.width, r.height].map(Math.floor) }); }
        const angka = (c) => c.match(/[\d.]+/g).map(Number);
        document.querySelectorAll('td[data-label]').forEach((e) => { const s = getComputedStyle(e, '::before'), r = e.getBoundingClientRect(); if (s.content !== 'none' && s.content !== 'normal') out.push({ i: `label ${e.dataset.label}`, w: angka(s.color), besar: false, r: [r.x, r.y, 90, r.height].map(Math.floor) }); });
        document.querySelectorAll('[placeholder]').forEach((e) => { const r = e.getBoundingClientRect(); out.push({ i: `contoh isi ${e.id}`, w: angka(getComputedStyle(e, '::placeholder').color), besar: false, r: [r.x + 17, r.y + 14, 120, 20].map(Math.floor) }); });
        return out; });
      await p.addStyleTag({ content: '*,*::before{color:transparent!important;text-decoration-color:transparent!important}svg{visibility:hidden}' });
      await p.evaluate(() => document.querySelectorAll('[placeholder]').forEach((e) => e.removeAttribute('placeholder')));
      for (let k = 0; k < 4; k++) {
        await tunggu(p, 350); const { data, info } = await sharp(await p.screenshot()).removeAlpha().raw().toBuffer({ resolveWithObject: true });
        for (const x of teks) { let min = 99; const [X, Y, W, H] = x.r;
          for (let yy = Math.max(0, Y); yy < Math.min(info.height, Y + H); yy += 2) for (let xx = Math.max(0, X); xx < Math.min(info.width, X + W); xx += 2) { const q = (yy * info.width + xx) * 3, bg = [data[q], data[q + 1], data[q + 2]], al = x.w[3] ?? 1; min = Math.min(min, rasio(x.w.slice(0, 3).map((v, j) => v * al + bg[j] * (1 - al)), bg)); }
          terukur++; if (min < (x.besar ? 3 : 4.5)) { const kk = `/${h} ${n} "${x.i}"`; rendah.set(kk, Math.min(min, rendah.get(kk) ?? 99)); } }
      }
      await p.close();
    }
    console.log(`kontras: ${terukur} pengukuran`); cek('kontras AA', !rendah.size, `\n${[...rendah].map(([k, v]) => `  ${v.toFixed(2)} ${k}`).join('\n')}`);
  },
};
for (const n of process.argv[2] ? process.argv[2].split(',') : Object.keys(uji)) { const a = lolos, g = gagal, t = Date.now(); await uji[n](); console.log(`${n}: ${lolos - a} lolos, ${gagal - g} gagal (${Math.round((Date.now() - t) / 1000)} d)`); }
await b.close(); process.exitCode = gagal ? 1 : 0;
