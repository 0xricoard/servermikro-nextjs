import { akhiranGratis, angkaHarga, lokasiServer, paketServer, panel, produk } from '../data/pesan';
import { bacaMentah, tulisMentah } from './simpan';

export type Hosting = { id: string; jenis: 'hosting'; panel: string; paket: number; gratis: boolean; alamat: string };
export type Server = { id: string; jenis: 'vps' | 'rdp'; paket: number; sistem: string; lokasi: string };
export type Layanan = Hosting | Server;

// Isi simpanan bisa basi atau diubah orang, jadi yang tidak cocok dengan daftar paket dibuang. Harga selalu dihitung ulang.
function sah(d: any): d is Layanan {
  if (!d || typeof d.id !== 'string' || !Number.isInteger(d.paket)) return false;
  if (d.jenis === 'hosting') return !!panel.find((p) => p.nama === d.panel)?.baris[d.paket] && typeof d.alamat === 'string' && typeof d.gratis === 'boolean';
  return (d.jenis === 'vps' || d.jenis === 'rdp') && !!paketServer[d.paket] && produk[d.jenis as 'vps'].pilihan.includes(d.sistem) && lokasiServer.includes(d.lokasi);
}
export const baca = () => bacaMentah().filter(sah);
export const tulis = (isi: Layanan[]) => tulisMentah(isi);

export function rinci(l: Layanan) {
  const p = produk[l.jenis];
  if (l.jenis === 'hosting') {
    const b = panel.find((x) => x.nama === l.panel)!.baris[l.paket];
    return { nama: `Hosting ${l.panel} ${b[0]}`, isi: l.alamat + (l.gratis ? akhiranGratis : ''), harga: angkaHarga(b[2]), href: p.href, siap: p.siap };
  }
  const b = paketServer[l.paket];
  return { nama: p.nama, isi: `${b[0]}, RAM ${b[1]}, ${l.sistem}, ${l.lokasi}`, harga: angkaHarga(b[4]), href: p.href, siap: p.siap };
}
export const jumlahkan = (isi: Layanan[]) => isi.reduce((n, l) => n + rinci(l).harga, 0);

// Pesanan percobaan terakhir, cuma buat halaman Selesai. Hilang saat tab ditutup.
const AKHIR = 'servermikro-pratinjau';
export function bacaAkhir(): Layanan[] {
  try { const d = JSON.parse(sessionStorage.getItem(AKHIR) ?? '[]'); return Array.isArray(d) ? d.filter(sah) : []; } catch { return []; }
}
export function tulisAkhir(isi: Layanan[]): boolean {
  try { sessionStorage.setItem(AKHIR, JSON.stringify(isi)); return true; } catch { return false; }
}
