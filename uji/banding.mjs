// Desain (kiri) dan hasil (kanan) berdampingan di 1440.
import sharp from 'sharp';
const F = process.argv[2]; const P = { index: 'Beranda', tentang: 'Tentang', website: 'Website-dan-aplikasi', hosting: 'Hosting-dan-SSL', server: 'Server-dan-proxy', testimoni: 'Testimoni', kontak: 'Kontak', masuk: 'Masuk-ke-akun' };
await Promise.all(Object.entries(P).map(async ([h, n]) => {
  const [a, b] = await Promise.all([`${F}/sm-${n}.jpg`, `uji/hasil/${h}-1440.jpg`].map((f) => sharp(f).resize({ width: 720 }).toBuffer({ resolveWithObject: true })));
  const t = Math.max(a.info.height, b.info.height);
  const buf = await sharp({ create: { width: 1450, height: t, channels: 3, background: '#888' } }).composite([{ input: a.data, left: 0, top: 0 }, { input: b.data, left: 730, top: 0 }]).jpeg({ quality: 82 }).toBuffer();
  for (let i = 0, y = 0; y < t; i++, y += 1450) await sharp(buf).extract({ left: 0, top: y, width: 1450, height: Math.min(1450, t - y) }).toFile(`/tmp/sm-b-${h}-${i}.jpg`);
}));
