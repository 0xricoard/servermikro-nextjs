# PRD: Website Servermikro

Status: revisi 29, desain disetujui Zidan untuk dibangun Alya (bagian 10). Semua kotak #121C48 memakai opacity 55%, halaman Website punya bagian harga, Kontak dan Masuk ke akun didesain ulang, kotak di atas gradient dibuat tembus. Desain: delapan frame di Page 1 Figma "Server Mikro" (Beranda, Tentang, Website dan aplikasi, Hosting dan SSL, Server dan proxy, Testimoni, Kontak, Masuk ke akun). Screen lama ada di page Draft. Tanggal: 24 Desember 2026.

## 1. Tujuan

Orang yang baru datang paham Servermikro itu apa, layanannya apa saja, berapa harganya, dan cara memesannya.

- **Untuk siapa:** orang yang mencari hosting atau server, dan pemilik usaha yang butuh website atau aplikasi. (Asumsi, belum ada data pengunjung.)
- **Aksi utama:** klik Chat WhatsApp.
- **Aksi kedua:** klik Lihat harga.

## 2. Alur pengunjung

Pembuka dengan info Servermikro > website dan aplikasi > hosting dan SSL > server dan proxy > testimoni > kontak.
Cerita: apa saja layanannya dan buktinya > website dan aplikasi untuk usahamu > hosting untuk websitemu > server dan proxy untuk proyekmu > masih bingung, tanya dulu.
Mau tahu lebih banyak: klik tombol di layanan itu, lanjut ke halaman detailnya.
Pelanggan lama: klik Masuk ke akun.

## 3. Isi halaman

Bagian ini menjelaskan Beranda. Halaman lain ada di bagian 3b.

Menu: Tentang, Website, Hosting, Server, Testimoni, Kontak, tombol Masuk ke akun. Semuanya membuka halaman sendiri, logo kembali ke Beranda.

### 1. Pembuka
- Judul: **Website, hosting, dan server dalam satu tempat**
- Kalimat: Mau bikin website atau aplikasi, cari hosting, atau sewa server? Semua bisa di sini, dan tim kami siap bantu.
- Tombol: Chat WhatsApp, Lihat harga
- Bento grid, sumbernya bagian About di servermikro.com:
  - Website dan aplikasi (kotak besar): kami buatkan sesuai kebutuhan usahamu, dengan contoh website (tambahan, belum ada di situs)
  - Hosting, server, dan proxy: web hosting, VPS Linux, VPS NAT, RDP Windows, proxy, masing-masing dengan penjelasan singkat
  - 5 pilihan negara server: Indonesia, Singapura, Amerika Serikat, Turki, dan Kanada (Kanada dari lokasi VPS NAT)
  - 99,9% jaminan uptime: AMD Ryzen 9 dan Intel Xeon, penyimpanan NVMe dan SSD
  - 24/7 bantuan teknis: email dan tiket kapan saja, chat jam 9 pagi sampai 9 malam WIB
  - Datamu lebih aman: SSL dan backup rutin
  - 350+ klien (kotak biru tembus) dan misi: kami bantu usaha dan perorangan berkembang di internet, lewat website, hosting, dan server yang bisa diandalkan

Bagian 2 sampai 4 adalah perkenalan singkat tiap layanan: judul menyebut nama layanan dan gunanya, kalimat di bawahnya berisi fakta, satu tampilan, lalu tombol ke halaman detail. Tidak ada tab.

### 2. Website dan aplikasi
- Judul: **Website dan aplikasi untuk usahamu**
- Kalimat: Company profile, toko online, sampai sistem khusus. Ceritakan kebutuhanmu, kami yang kerjakan.
- Slider kanan kiri dalam jendela browser Mac. Tiga contoh (kedai kopi, mebel, keramik), ganti dengan hasil kerja asli sebelum tayang.
- Tombol: Mulai bikin website

### 3. Hosting dan SSL
- Judul: **Hosting aman untuk websitemu**
- Kalimat: Sudah dapat SSL gratis dan backup harian, uptime dijamin 99,9%. Nggak cocok? Ada garansi uang kembali 7 hari.
- Alamat contoh: https://websitemu.com. Di bawahnya: Ada gembok ini, artinya koneksi ke websitemu aman.
- Foto dapur restoran malam hari pilihan Zidan, dengan contoh notifikasi reservasi jam 21.40. Sumber, lisensi, dan papan nama restoran di foto perlu dicek sebelum tayang.
- Tombol: Pilih paket hosting. Pilihan cPanel atau DirectAdmin dijelaskan di halaman detail.

### 4. Server dan proxy
- Judul: **Server dan proxy untuk proyekmu**
- Kalimat: Pakai VPS kalau website atau aplikasimu butuh server sendiri. Mau kerja di Windows dari jauh? Ada RDP. Butuh IP tambahan? Ada proxy.
- VPS Linux, RDP Windows, VPS NAT, proxy.
- Tombol: Pilih server atau proxy

Harga di desain memakai harga toko:

| Layanan | Di desain (toko) | Halaman depan servermikro.com |
|---|---|---|
| Web Hosting | Rp5.099 | Rp5.000 |
| VPS Linux | Rp85.000 | Rp45.000 |
| RDP Windows | Rp85.000 | Rp85.000 |
| VPS NAT | Rp10.000 | Rp6.000 |
| Proxy | Rp25.000 per 10 IP | Tidak ditulis |

### 5. Testimoni
- Judul: **Kata mereka yang sudah pakai**

Tiga testimoni dari servermikro.com, diterjemahkan dan dipendekkan: Ahmad Rizki, Budi Santoso, Lisa Chen.

### 6. Kontak
- Judul: **Bingung pilih yang mana? Tanya dulu aja.**
- Tombol Chat WhatsApp, nomor WhatsApp dan jamnya, email bantuan teknis 24 jam, alamat kantor, melayani sejak 2020
- Footer: Status server, Ketentuan, Privasi, Pengembalian dana

## 3b. Halaman menu

| Halaman | Isi |
|---|---|
| Tentang | Angka (2020, 350+, 99,9%, 5 negara), misi, tiga layanan dengan harga mulai, lokasi server |
| Website dan aplikasi | Contoh website, pilihan toko online, company profile, dan sistem khusus, harga dua paket, yang perlu disiapkan sebelum chat |
| Hosting dan SSL | 5 paket cPanel dan 5 paket DirectAdmin (Singapura), yang didapat di semua paket, 4 pertanyaan |
| Server dan proxy | 3 paket VPS Linux dan RDP Windows (harga sama), VPS NAT, harga proxy 4 merek |
| Testimoni | 6 testimoni dari servermikro.com, diterjemahkan dan dipendekkan |
| Kontak | WhatsApp, email, kantor, form Nama, Email, Subjek, Pesan (sama seperti situs sekarang). Judul dan kontak di kiri tanpa kotak, form di kanan. Acuan: linear.app/contact/sales dan vercel.com/contact |
| Masuk ke akun | Email, kata sandi, ingat saya, lupa kata sandi, daftar (sama seperti toko sekarang). Tanpa menu, form langsung di atas latar tanpa kotak pembungkus. Acuan: resend.com/login |

Harga hosting, server, dan proxy dari my.servermikro.com, dicek 24 Desember 2026. Tombol pesan mengarah ke toko.

### Harga pembuatan website

Isi dan angkanya mengikuti desnet.id/web-design (dicek 24 Desember 2026) atas permintaan Zidan. Ini harga Desnet, belum dikonfirmasi sebagai harga Servermikro.

| | Company profile | Toko online |
|---|---|---|
| Harga | Rp3 juta | Rp7 juta |
| Biaya pengelolaan tahun ke-2 | Rp1.350.000 | Rp3.450.000 |
| Hosting | 5 GB | 10 GB |
| Fitur | Banyak halaman, galeri, portofolio, testimoni, form kontak, portal berita, kalender acara | Banyak halaman, katalog, keranjang, akun member, live chat, banner pop-up, galeri, portofolio, testimoni, form, kalender |

Termasuk di dua paket: 2 pilihan desain dengan 4 kali revisi, domain (.com, .net, .org) dan SSL gratis, email tanpa batas akun, gratis ubah teks atau gambar 3 bulan, pendaftaran ke Google dan statistik pengunjung, backup otomatis. WordPress dan WooCommerce tidak disebut. Sistem khusus dihitung sesuai kebutuhan.

Belum didesain: daftar akun, lupa kata sandi, form gagal dan berhasil terkirim, Status server, Ketentuan, Privasi, Pengembalian dana.

## 4. Tahap

| | Phase 1 (MVP) | Phase 2 |
|---|---|---|
| Halaman | Beranda dan tujuh halaman menu | Belum ada |
| Contoh website | Tiga contoh berlabel | Hasil kerja asli |
| Kontak | Tombol WhatsApp dan form pesan | Belum ada |
| Ukuran layar | Semua ukuran mulai 360 px, diturunkan dari desain desktop | Belum ada |

Tidak masuk Phase 1: flash sale dan blog. Pertanyaan umum hanya ada di halaman Hosting dan SSL.

## 5. Kasus khusus

- **Harga landing beda dengan toko:** jangan tayang sebelum sama, karena pengunjung akan melihat harga naik saat memesan.
- **Chat di luar jam 09.00 sampai 21.00 WIB:** arahkan ke email atau tiket, yang dukungannya 24/7.
- **Belum ada hasil kerja asli:** pertahankan label contoh atau sembunyikan slider.

## 6. Arah visual

- Satu latar gelap #070D26 dari atas sampai bawah. Tidak ada bagian yang punya warna latar sendiri.
- Cahaya biru #1F4BFF hanya muncul di pembuka dan kontak, keduanya memudar ke latar yang sama. Foto restoran juga memudar di atas dan bawah.
- Teks utama putih. Teks pendukung #AEB9DA di latar gelap dan #D9E2FF di latar biru. Kotak #121C48, notifikasi #1D2B68, "https://" #8EA6FF. Tanpa bayangan.
- Font Host Grotesk, hanya Regular dan Medium. Ukuran: 92 judul pembuka, 80 judul kontak, 64 judul bagian, 52 angka dan alamat, lalu 28, 24, 20, 18, 16. Judul Masuk ke akun 52. Paling kecil 16, kecuali isi contoh website.
- Kotak bento: tanpa garis tepi, sudut 20 px, isi setengah tembus supaya gradient tetap terlihat.
- Semua kotak #121C48 di semua halaman memakai opacity 55%, di atas gradient maupun di latar gelap. Di Beranda, kotak klien memakai #1F4BFF 55% dan kotak "Datamu lebih aman" #1D2B68 55% supaya tetap kelihatan di ujung gradient. Kolom isian: putih 8% di Kontak, 10% di Masuk ke akun.
- Kotak tanpa garis yang sama dipakai di alamat SSL, daftar server (2x2), dan testimoni (tiga kotak).
- Semua judul rata tengah. Pengecualian: judul Kontak rata kiri. Isi memakai kolom selebar 1120 px yang sama, kecuali slider, menu, dan footer.

## 7. Temuan (servermikro.com, dicek 24 Desember 2026)

- Jumlah klien ditulis 350+ dan 1000+ di bagian berbeda. Desain memakai 350+, sesuai bagian About.
- Flash sale 64% tidak menyebut produknya, jadi tidak dimasukkan.
- Iklan Google otomatis menyisipkan tautan asing ke teks situs.
- Jasa pembuatan website dan aplikasi belum tertulis di sana.
- VPS dan RDP Turki habis di toko. Server Indonesia ditulis di halaman depan, tapi tidak ada di toko.
- DirectAdmin Amerika Serikat mulai Rp4.000, lebih murah dari harga mulai di desain (Rp5.099, Singapura).
- Toko tidak menulis masa berlaku proxy, jadi desain tidak menyebut "per bulan" untuk proxy.

## 8. Keputusan

**Sudah diputuskan Zidan**
- Pakai susunan tiga layanan, tampilan gelap, gradient menyatu tanpa belang.
- Pembuka rata tengah dan harus memuat jasa website. Angka tampil di pembuka.
- Pembuka langsung memakai info dari situs sekarang, ditambah layanan website dan aplikasi, dan awal tiap bagian langsung menunjukkan itu layanan apa.
- Bento tanpa garis tepi, tanpa tab, dan detail tiap layanan di halaman terpisah.
- Copy bagian layanan memakai gaya Hostinger: nama layanan dan gunanya langsung di judul, kalimat pendek, tombol berupa ajakan. Jangan pakai judul kiasan. Kalimatnya tulisan sendiri, bahasanya santai dan tidak kaku.
- Semua kotak #121C48 dibuat tembus, tidak ada yang berwarna penuh.
- Jam 9 pagi sampai 9 malam ditulis di info pembuka. CMS tidak disebut.
- Ada jasa pembuatan website dan aplikasi, serta slider portofolio website.

**Perlu diputuskan**
- Harga dan isi paket website: tetap sama dengan Desnet atau pakai angka Servermikro sendiri.
- Harga mana yang benar: halaman depan atau toko.
- Jumlah klien yang benar: 350+ (dipakai di desain) atau 1000+.
- Turki dan Indonesia tetap ditulis sebagai lokasi server atau dihapus.

## 9. Ukuran berhasil

- Uji ke 5 orang yang belum kenal Servermikro: minimal 4 bisa menyebut Servermikro itu apa dan dua layanannya. (Target usulan.)
- Setelah tayang: hitung klik Pesan dan Chat WhatsApp. Target ditentukan setelah ada data awal.

## 10. Implementasi (untuk Alya)

Hasil akhir: website yang jalan di preview lokal. Belum boleh dipublish.

### Halaman dan alamat
| Halaman | Alamat | Desain |
|---|---|---|
| Beranda | / | ada |
| Tentang | /tentang | ada |
| Website dan aplikasi | /website | ada |
| Hosting dan SSL | /hosting | ada |
| Server dan proxy | /server | ada |
| Testimoni | /testimoni | ada |
| Kontak | /kontak | ada |
| Masuk ke akun | /masuk | ada |
| Ketentuan, Privasi, Pengembalian dana | /ketentuan, /privasi, /pengembalian-dana | belum ada, ikuti gaya halaman lain |
| Halaman tidak ditemukan | 404 | belum ada, ikuti gaya halaman lain |

### Tautan
- Chat WhatsApp: https://wa.me/62895365906433
- Email: support@servermikro.com
- Status server: https://status.servermikro.com/
- Toko: https://my.servermikro.com/products/ ditambah hosting-cpanel, hosting-directadmin, vps-linux, rdp-windows, vps-nat, atau proxy-server
- Login asli https://my.servermikro.com/login, daftar https://my.servermikro.com/register, lupa kata sandi https://my.servermikro.com/password/request

### Responsif
- Mulai dari 360 px. Cek 360, 768, 1280, 1440. Tidak ada scroll ke samping, juga saat diperbesar 400%.
- HP: judul pembuka sekitar 40 sampai 44 px, isi satu kolom, tombol utama selebar layar, menu jadi panel.
- Tablet: bento dua kolom. Tabel harga di HP berubah jadi daftar per paket, bukan tabel yang digeser.

### WCAG 2.2 tingkat AA
- Kontras teks 4,5:1, teks besar dan batas kolom isian 3:1, diukur di titik cahaya paling terang, bukan di warna dasar. Kalau gagal, redupkan cahayanya.
- Semua bisa dipakai lewat keyboard, fokus terlihat dan tidak tertutup menu, ada tautan "Lompat ke isi".
- Menu HP: Escape menutup, fokus kembali ke tombolnya.
- Slider: tombol sebelumnya dan berikutnya, tidak jalan sendiri, bisa digeser di HP.
- Form: label terlihat, pesan salah di bawah kolomnya dan terbaca pembaca layar, isian tidak hilang saat gagal, autocomplete dan tempel kata sandi diizinkan.
- Target sentuh 44 px, bahasa halaman id, satu h1 per halaman, alt untuk gambar yang punya arti.

### Gerak
- Cahaya latar bergerak pelan terus dan berhenti saat di luar layar atau tab tidak aktif. Ini gerak utamanya.
- Animasi pembuka sekitar 1,4 detik: judul, kotak utama, dan kartu muncul hampir bersamaan. Bukan efek mengetik.
- Scroll halus untuk mouse dan trackpad. Sentuhan, keyboard, dan scrollbar tetap bawaan browser.
- Tombol, menu, slider, dan pertanyaan punya respons kecil saat dipakai. Tidak ada fade naik di setiap bagian atau efek hover di semua kartu.
- Slider dan pertanyaan bergerak saat dipakai, bukan sendiri.
- Kalau pengunjung memilih gerak minim: gradient diam, isi langsung tampil, scroll biasa. Kalau JavaScript gagal, isi tetap terbaca.
- Karena cahaya bergerak lebih dari 5 detik, sediakan tombol kecil untuk menghentikannya di footer (WCAG 2.2.2).

### Form dan login
- Form Kontak belum punya penerima. Buat keadaan kosong, salah isi, mengirim, berhasil, dan gagal. Selama belum tersambung, tampilkan gagal yang jujur dengan jalan ke WhatsApp dan email. Jangan menampilkan "terkirim" palsu.
- /masuk belum tersambung ke toko. Kata sandi tidak boleh dikirim atau disimpan ke mana pun. Arahkan ke login asli.

### Halaman ketentuan
Di servermikro.com, Terms of Service, Privacy Policy, dan Refund Policy hanya tautan kosong (dicek 24 Desember 2026). Teks aslinya tidak ada, jadi jangan mengarang aturan hukum. Buat halamannya, beri label "Draf", noindex, dan isi hanya fakta ini:
- **Ketentuan:** layanan yang dijual, jam chat 09.00 sampai 21.00 WIB, pesanan VPS dan RDP di luar jam itu diproses pada jam kerja, hosting cPanel dan DirectAdmin diproses otomatis, uptime 99,9%.
- **Privasi:** form Kontak meminta nama, email, subjek, dan pesan. Daftar akun di toko meminta nama, email, nomor telepon, dan alamat.
- **Pengembalian dana:** hosting punya garansi uang kembali 7 hari. Cara mengajukan: hubungi WhatsApp atau email.

Yang harus diisi Zidan: syarat garansi 7 hari dan apakah berlaku untuk VPS, RDP, dan proxy, aturan pemakaian dan pemblokiran akun, perpanjangan dan keterlambatan bayar, lama data disimpan, pihak yang ikut mengolah data, dan metode pengembalian dana.

### Selesai kalau
- Semua halaman cocok dengan desain di 1440 dan rapi di empat ukuran.
- Semua tautan dicoba, semua keadaan form dicek, keyboard dicoba dari awal sampai akhir.
- Pemeriksaan aksesibilitas otomatis tanpa masalah serius, ditambah cek manual.
- Angka Lighthouse asli dari build produksi dilaporkan apa adanya.
