// Membuat gambar saat link dibagikan (public/og.png, 1200x630) dari aset yang sudah ada:
// cahaya latar (public/cahaya.webp), ikon (public/favicon.svg), dan tulisan logo (src/components/Logo.astro).
// Pakai: node uji/buat-og.mjs
import sharp from 'sharp';
import { readFileSync } from 'node:fs';

const W = 1200, H = 630;
const logo = readFileSync('src/components/Logo.astro', 'utf8').match(/<path d="([^"]+)"/)[1];
const ikon = readFileSync('public/favicon.svg', 'utf8');

const cahaya = await sharp('public/cahaya.webp').resize(W, H, { fit: 'fill' }).ensureAlpha(0.8).png().toBuffer();
const ikonPng = await sharp(Buffer.from(ikon)).resize(168, 168).png().toBuffer();
// Tulisan logo aslinya 118x18, diperbesar 5 kali.
const tulisan = await sharp(Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="590" height="90" viewBox="0 0 118 18"><path fill="#fff" d="${logo}"/></svg>`)).png().toBuffer();

const lebar = 168 + 48 + 590, kiri = Math.round((W - lebar) / 2);
await sharp({ create: { width: W, height: H, channels: 4, background: '#070D26' } })
  .composite([
    { input: cahaya, top: 0, left: 0 },
    { input: ikonPng, top: Math.round((H - 168) / 2), left: kiri },
    { input: tulisan, top: Math.round((H - 90) / 2) + 6, left: kiri + 168 + 48 },
  ])
  .png({ compressionLevel: 9 })
  .toFile('public/og.png');
console.log('public/og.png dibuat');
