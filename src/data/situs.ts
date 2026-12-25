// Semua kontak, tautan, harga, dan paket ada di file ini. Ganti di sini, semua halaman ikut berubah.

// Pesan awal yang otomatis terisi di semua tombol dan tautan WhatsApp.
const pesanWa = 'Halo Kak, ingin konsultasi website';
const whatsappDasar = 'https://wa.me/62895365906433';

export const kontak = {
  whatsapp: '0895-3659-06433',
  whatsappDasar, // tanpa pesan, dipakai form yang mengisi pesannya sendiri
  whatsappUrl: `${whatsappDasar}?text=${encodeURIComponent(pesanWa)}`,
  email: 'support@servermikro.com',
  perusahaan: 'PT Servermikro Teknologi Indonesia',
  alamat: ['Jalan Raya Wiradesa, Pekalongan,', 'Jawa Tengah 51152'],
};

// Data pendaftaran perusahaan, dari Zidan 25 Desember 2026. Tampil di halaman Tentang.
export const legalitas = {
  terdaftar: 'Desember 2026',
  sertifikat: 'AHU-A150911.AH.01.30.Tahun 2026',
  nib: '2512260030356',
};

const toko = 'https://my.servermikro.com';
export const tautan = {
  status: 'https://status.servermikro.com/',
  login: `${toko}/login`,
  daftar: `${toko}/register`,
  lupaSandi: `${toko}/password/request`,
  cpanel: `${toko}/products/hosting-cpanel`,
  directadmin: `${toko}/products/hosting-directadmin`,
  vpsLinux: `${toko}/products/vps-linux`,
  rdp: `${toko}/products/rdp-windows`,
  vpsNat: `${toko}/products/vps-nat`,
  proxy: `${toko}/products/proxy-server`,
};

// Penerima form Kontak. Selama kosong, form menampilkan gagal yang jujur dan mengarahkan ke WhatsApp dan email.
// Isi lewat PUBLIC_FORM_URL di file .env (alamat yang menerima POST JSON: nama, email, subjek, pesan).
export const formUrl: string = import.meta.env.PUBLIC_FORM_URL ?? '';

export const menu = [
  { label: 'Tentang', href: '/tentang' },
  { label: 'Website', href: '/website' },
  { label: 'Hosting', href: '/hosting' },
  { label: 'Server', href: '/server' },
  { label: 'Testimoni', href: '/testimoni' },
  { label: 'Kontak', href: '/kontak' },
];

export const menuBawah = [
  { label: 'Status server', href: tautan.status },
  // Ketentuan, Privasi, dan Pengembalian dana ditahan sampai isinya disetujui (halamannya src/pages/_*.astro).
];

// Harga toko my.servermikro.com, dicek 24 Desember 2026. BELUM dikonfirmasi: halaman depan lama menulis angka lain.
export const mulai = {
  hosting: { nilai: 'Rp5.099', satuan: 'per bulan' },
  vpsLinux: { nilai: 'Rp85.000', satuan: 'per bulan' },
  rdp: { nilai: 'Rp85.000', satuan: 'per bulan' },
  vpsNat: { nilai: 'Rp10.000', satuan: 'per bulan' },
  proxy: { nilai: 'Rp25.000', satuan: 'per 10 IP' },
  // Sementara: harga website belum diputuskan, jadi tampil tanpa angka.
  website: { nilai: 'Sesuai kebutuhan', satuan: '' },
};

// BELUM dikonfirmasi Zidan. Sementara: jumlah klien tidak ditampilkan, lokasi server cuma 3 negara.
export const angka = { sejak: '2020', uptime: '99,9%', negara: '3' };

export const daftarServer = [
  { nama: 'VPS Linux', isi: 'Server sendiri di Amerika Serikat', harga: mulai.vpsLinux },
  { nama: 'RDP Windows', isi: 'Komputer Windows yang bisa dibuka dari mana saja', harga: mulai.rdp },
  { nama: 'VPS NAT', isi: 'Paling hemat, pakai IP bersama di Kanada', harga: mulai.vpsNat },
  { nama: 'Proxy', isi: 'Ada ABCProxy, PIA S5, 9Proxy, dan 922 Proxy', harga: mulai.proxy },
];

export const layanan = [
  { ikon: 'website', nama: 'Website dan aplikasi', isi: 'Company profile, toko online, sampai sistem khusus.', harga: mulai.website, href: '/website' },
  { ikon: 'aman', nama: 'Hosting dan SSL', isi: 'Biar websitemu online dan koneksinya aman.', harga: mulai.hosting, href: '/hosting' },
  { ikon: 'server', nama: 'Server dan proxy', isi: 'VPS Linux, RDP Windows, VPS NAT, dan proxy.', harga: mulai.vpsNat, href: '/server' },
] as const;

export const lokasi = [
  { nama: 'Singapura', isi: 'Hosting cPanel dan DirectAdmin' },
  { nama: 'Amerika Serikat', isi: 'VPS Linux, RDP Windows, dan hosting' },
  { nama: 'Kanada', isi: 'VPS NAT dengan IP bersama' },
];

// Sementara: harga, biaya tahunan, dan isi paket website ditahan karena angkanya dari Desnet.
// Ubah jadi true kalau Zidan sudah menyetujui harga dan isinya.
export const hargaWebsiteTampil = false;

// Angka dari Desnet, BUKAN harga resmi Servermikro. Belum dikonfirmasi.
export const paketWebsite = [
  {
    nama: 'Company profile', isi: 'Buat mengenalkan usaha atau instansimu.', harga: 'Rp3 juta', kelola: 'Rp1.350.000', tombol: 'Pesan company profile',
    fitur: ['Bisa banyak halaman', 'Galeri foto dan video', 'Portofolio dan testimoni', 'Form kontak', 'Portal berita dan kalender acara', 'Hosting 5 GB'],
  },
  {
    nama: 'Toko online', isi: 'Buat jualan langsung dari websitemu.', harga: 'Rp7 juta', kelola: 'Rp3.450.000', tombol: 'Pesan toko online',
    fitur: ['Katalog produk dan banyak halaman', 'Keranjang belanja', 'Akun member', 'Live chat dan banner pop-up', 'Galeri, portofolio, testimoni, form, dan kalender', 'Hosting 10 GB'],
  },
];

export const termasukWebsite = [
  ['2 pilihan desain', 'Bisa revisi sampai 4 kali.'],
  ['Domain dan SSL gratis', 'Pilih .com, .net, atau .org.'],
  ['Email pakai nama domainmu', 'Jumlah akunnya tanpa batas.'],
  ['Gratis ubah isi 3 bulan', 'Buat ganti teks atau gambar.'],
  ['Siap dicari di Google', 'Lengkap dengan statistik pengunjung.'],
  ['Backup otomatis', 'Salinan websitemu dibuat otomatis.'],
];

export const siapkan = [
  ['Tentang usahamu', 'Nama usaha dan apa yang kamu jual.'],
  ['Foto', 'Produk, tempat, atau orang di baliknya.'],
  ['Kontak', 'Nomor WhatsApp, alamat, dan jam buka.'],
  ['Contoh', 'Website lain yang kamu suka.'],
];

export const paketHosting = [
  {
    nama: 'cPanel', isi: 'Email tanpa batas mulai dari paket 1 GB.', href: tautan.cpanel, tombol: 'Pilih cPanel',
    baris: [['512 MB', '1 akun', 'Rp6.500'], ['1 GB', 'Tanpa batas', 'Rp15.000'], ['5 GB', 'Tanpa batas', 'Rp30.000'], ['15 GB', 'Tanpa batas', 'Rp55.000'], ['50 GB', 'Tanpa batas', 'Rp150.000']],
  },
  {
    nama: 'DirectAdmin', isi: 'Harga mulainya lebih murah.', href: tautan.directadmin, tombol: 'Pilih DirectAdmin',
    baris: [['512 MB', '3 akun', 'Rp5.099'], ['2 GB', '5 akun', 'Rp10.000'], ['5 GB', '10 akun', 'Rp30.000'], ['15 GB', '15 akun', 'Rp50.000'], ['30 GB', 'Tanpa batas', 'Rp105.000']],
  },
];

export const tanya = [
  ['Kapan hostingnya aktif?', 'Diproses otomatis setelah kamu bayar.'],
  ['Kalau nggak cocok?', 'Uangmu bisa kembali dalam 7 hari setelah beli.'],
  ['Bedanya cPanel dan DirectAdmin?', 'Dua-duanya tempat mengatur website, file, dan email. Beda di tampilan dan harga.'],
  ['Servernya pakai apa?', 'Prosesor AMD Ryzen 9 dan penyimpanan NVMe Gen4.'],
];

export const paketVps = {
  kolom: ['Prosesor', 'RAM', 'Penyimpanan', 'Bandwidth', 'Per bulan'],
  baris: [
    ['2 CPU', '4 GB', '25 GB NVMe', '2.000 GB', 'Rp85.000'],
    ['4 CPU', '8 GB', '50 GB NVMe', '2.000 GB', 'Rp120.000'],
    ['6 CPU', '16 GB', '100 GB NVMe', '4.000 GB', 'Rp190.000'],
  ],
};

export const vpsNat = [
  ['Prosesor', '1 CPU'], ['RAM', '1 GB'], ['Penyimpanan', '10 GB SSD'],
  ['Bandwidth', 'Tanpa batas'], ['Kecepatan', '300 Mbps'], ['Port', '4 port'],
  ['Lokasi', 'Kanada'], ['Aktif dalam', '10 sampai 30 menit'],
];

export const hargaProxy = {
  kolom: ['Merek', '10 IP', '50 IP', '100 IP', '200 IP'],
  baris: [
    ['ABCProxy', 'Rp25.000', 'Rp70.000', 'Rp125.000', 'Rp235.000'],
    ['PIA S5', 'Rp35.000', 'Rp83.000', 'Rp147.000', 'Rp247.000'],
    ['9Proxy', 'Rp40.000', 'Rp80.000', 'Rp120.000', 'Rp200.000'],
    ['922 Proxy', 'Tidak ada', 'Rp150.000', 'Rp200.000', 'Rp300.000'],
  ],
};

export const testimoni = [
  { nama: 'Ahmad Rizki', peran: 'Pemilik toko online, web hosting', isi: 'Website kami sekarang cepat sekali dibuka, dan tim support selalu sigap membantu.' },
  { nama: 'Budi Santoso', peran: 'Software developer, VPS Linux', isi: 'Pas untuk kebutuhan development kami. Cepat aktif, performanya bagus, dan harganya terjangkau.' },
  { nama: 'Lisa Chen', peran: 'Desainer grafis, RDP Windows', isi: 'Saya bisa membuka software desain dari mana saja. Koneksinya stabil.' },
  { nama: 'Emilia Everlynn', peran: 'Kreator konten, web hosting', isi: 'Blog saya cepat dibuka dan belum pernah down. Customer support-nya juga responsif banget.' },
  { nama: 'Sarah Williams', peran: 'Agensi digital marketing, proxy', isi: 'Proxy-nya bagus banget. IP⁠-⁠nya berkualitas, rotasinya bagus, dan cocok buat campaign marketing kami.' },
  { nama: 'Rahman Hassan', peran: 'Komunitas game, VPS NAT', isi: 'Cocok buat server game kami. Harganya sepadan, latensinya rendah banget, dan komunitas kami suka performanya.' },
];
