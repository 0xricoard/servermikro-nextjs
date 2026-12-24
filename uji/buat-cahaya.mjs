// Membuat cahaya latar dari gambar desain: diperkecil, dihaluskan, dan warnanya dibatasi maksimal #1F4BFF.
import sharp from 'sharp';
const W = 240, H = 215, max = [31, 75, 255];
const d = await sharp('aset-asli/image-ddcc77be3eb7.jpg').resize(W, H, { fit: 'fill' }).blur(1.5).removeAlpha().raw().toBuffer();
for (let i = 0; i < d.length; i += 3) for (let c = 0; c < 3; c++) d[i + c] = Math.min(d[i + c], max[c]);
await sharp(d, { raw: { width: W, height: H, channels: 3 } }).webp({ lossless: true }).toFile('public/cahaya.webp');
