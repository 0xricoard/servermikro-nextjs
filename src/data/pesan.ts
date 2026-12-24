// Isi halaman pesan. Harga dan paketnya tetap dari situs.ts, jadi cukup diganti di satu tempat.
import { paketHosting, paketVps, tautan } from './situs';

export const akhiranGratis = '.mikrosite.web.id';
export const lokasiServer = ['Ohio', 'Texas', 'Arizona'];
export const panel = paketHosting.map((p) => ({ nama: p.nama, baris: p.baris }));
export const paketServer = paketVps.baris;

export const produk = {
  hosting: { nama: 'Hosting', judul: 'Pesan hosting', href: '/pesan-hosting', toko: tautan.cpanel, sistem: '', pilihan: [] as string[], awal: '', siap: 'Diproses otomatis' },
  vps: { nama: 'VPS Linux', judul: 'Pesan VPS Linux', href: '/pesan-vps-linux', toko: tautan.vpsLinux, sistem: 'Sistem operasi', pilihan: ['Ubuntu', 'Debian', 'CentOS', 'AlmaLinux', 'Rocky Linux'], awal: 'Ubuntu', siap: 'Sedang disiapkan' },
  rdp: { nama: 'RDP Windows', judul: 'Pesan RDP Windows', href: '/pesan-rdp-windows', toko: tautan.rdp, sistem: 'Versi Windows', pilihan: ['Windows Server 2019', 'Windows Server 2022'], awal: 'Windows Server 2022', siap: 'Sedang disiapkan' },
};
export type Jenis = keyof typeof produk;

export const angkaHarga = (teks: string) => Number(teks.replace(/\D/g, ''));
export const rupiah = (n: number) => `Rp${String(n).replace(/\B(?=(\d{3})+$)/g, '.')}`;
