// Foto semua halaman di empat lebar layar. Pakai: node uji/foto.mjs [halaman,...] [lebar,...]
import { chromium } from 'playwright-core';
import { mkdirSync } from 'node:fs';
const semua = ['index', 'tentang', 'website', 'hosting', 'server', 'testimoni', 'kontak', 'masuk', 'ketentuan', 'privasi', 'pengembalian-dana', '404'];
const hal = process.argv[2] ? process.argv[2].split(',') : semua;
const lebar = (process.argv[3] ?? '360,768,1280,1440').split(',').map(Number);
const dasar = process.env.URL_UJI ?? 'http://localhost:4400';
mkdirSync('uji/hasil', { recursive: true });
const b = await chromium.launch({ channel: 'chrome' });
const antre = lebar.flatMap((w) => hal.map((h) => [w, h]));
async function foto(w, h) {
  const hp = w < 500, tinggi = hp ? 780 : 900;
  const p = await b.newPage({ reducedMotion: process.env.DIAM ? "reduce" : null, viewport: { width: w, height: tinggi }, isMobile: hp, hasTouch: hp }); const galat = [];
  p.on('console', (m) => m.type() === 'error' && galat.push(m.text())); p.on('pageerror', (e) => galat.push(String(e)));
  await p.goto(`${dasar}/${h === 'index' ? '' : h}`, { waitUntil: 'load' });
  await p.evaluate(async () => { document.querySelectorAll('img').forEach((i) => (i.loading = 'eager')); await Promise.all([...document.images].map((i) => i.decode().catch(() => {}))); });
  await p.waitForTimeout(1500);
  const u = await p.evaluate(() => ({ t: document.documentElement.scrollHeight, lebih: document.documentElement.scrollWidth - innerWidth,
    terpotong: [...document.querySelectorAll('h1,h2,h3,p,a,button,td,th,dd,dt,span,b')].filter((e) => { const r = e.getBoundingClientRect(); return r.width && !e.closest('.baca,.peramban,.slider__rel,.panel,thead,.lompat') && (r.right > innerWidth + 1 || r.left < -1 || (e.scrollWidth > e.clientWidth + 2 && getComputedStyle(e).display !== 'inline')); }).map((e) => e.textContent.trim().slice(0, 40)) }));
  // Layar ditinggikan, bukan fullPage: fullPage membuat posisi slider meleset di foto.
  await p.setViewportSize({ width: w, height: Math.max(u.t, tinggi) }); await p.waitForTimeout(250);
  await p.screenshot({ path: `uji/hasil/${h}-${w}.jpg`, type: 'jpeg', quality: 80 });
  if (u.lebih > 0 || u.terpotong.length || galat.length) console.log('PERIKSA', w, h, JSON.stringify(u), galat.join(' | '));
  await p.close();
}
let n = 0;
await Promise.all([1].map(async () => { while (antre.length) { await foto(...antre.shift()); n++; } }));
console.log(`${n} foto selesai`);
await b.close();
