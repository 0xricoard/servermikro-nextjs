// Lembar periksa: potongan halaman berjajar supaya mudah dilihat. Pakai: node uji/strip.mjs 360 1900 5 index,website
import sharp from 'sharp';
const [w, t, n] = process.argv.slice(2, 5).map(Number); const pot = [];
for (const h of process.argv[5].split(',')) { const f = `uji/hasil/${h}-${w}.jpg`; const m = await sharp(f).metadata(); for (let y = 0; y < m.height; y += t) pot.push([f, y, Math.min(t, m.height - y)]); }
for (let i = 0; i * n < pot.length; i++) {
  const g = await Promise.all(pot.slice(i * n, i * n + n).map(async ([f, y, l], k) => ({ input: await sharp(f).extract({ left: 0, top: y, width: w, height: l }).toBuffer(), left: k * (w + 14), top: 0 })));
  await sharp({ create: { width: g.length * (w + 14), height: t, channels: 3, background: '#888' } }).composite(g).jpeg({ quality: 82 }).toFile(`/tmp/sm-s-${w}-${process.argv[6]}-${i}.jpg`);
}
