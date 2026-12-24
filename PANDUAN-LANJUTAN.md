# Lanjutan website Servermikro

Panduan pindah kerja ke Hermes. Kondisi per 24 Desember 2026.

**Status: belum siap tayang.** Tampilannya sudah jadi (18 halaman, HP dan laptop). Yang kurang: tombol beli, form Kontak, beberapa klaim, dan halaman legal.

## 1. Mulai dari sini

1. Kirim `servermikro-kode-sumber.zip` ke Hermes. Ini yang bisa diedit. `servermikro-website.zip` cuma hasil jadi untuk hosting.
2. Tempel perintah pertama di bagian 5. Hermes bisa langsung mengerjakan bagian 2 tanpa menunggu jawabanmu.
3. Jawab pertanyaan di bagian 3, lalu tempel perintah kedua.
4. Pasang ke hosting pakai bagian 6.

Setelah pindah, edit di Hermes saja. Perubahan di sana tidak masuk ke folder di Mac, jadi dua versinya bisa berbeda.

## 2. Yang kurang dan bisa langsung dikerjakan

| No | Yang kurang | Perbaikannya | File |
|---|---|---|---|
| 1 | Tombol beli hosting, VPS Linux, dan RDP masuk ke alur percobaan. Orang belum bisa beli. | Arahkan ke toko: `tautan.cpanel`, `tautan.directadmin`, `tautan.vpsLinux`, `tautan.rdp`. | `src/data/situs.ts` (paketHosting), `src/pages/server.astro` |
| 2 | Halaman pesan, keranjang, bayar, dan selesai cuma simulasi, tapi meminta data dan kata sandi. | Jangan ikut dipasang. Beri awalan `_` di nama filenya, lepas ikon dan tautan keranjang. | `src/pages/`, `src/components/Kepala.astro` |
| 3 | Halaman `/masuk` punya form kata sandi yang tidak tersambung. | Jangan ikut dipasang. Tombol masuk di menu sudah benar ke toko. | `src/pages/masuk.astro` |
| 4 | Form Kontak belum punya penerima, jadi selalu gagal terkirim. | Sembunyikan form selama `formUrl` kosong. Sisakan WhatsApp dan email. | `src/pages/kontak.astro` |
| 5 | Ketentuan, Privasi, dan Pengembalian dana masih draf, tapi ada di footer. | Tahan halamannya dan lepas tautannya sampai isinya disetujui. | `src/data/situs.ts` (menuBawah) |
| 6 | "Bantuan teknis 24 jam" bisa dikira selalu dijawab 24 jam. Chat cuma jam 09.00-21.00 WIB. | Ganti jadi "Email dan tiket bisa dikirim kapan saja". | `index.astro`, `Penutup.astro` |
| 7 | Belum ada canonical (alamat resmi halaman), gambar saat link dibagikan, robots.txt, dan sitemap. | Tambahkan, tanpa memasukkan halaman yang ditahan. | `src/layouts/Dasar.astro`, `public/` |
| 8 | Tombol dua paket website membuka chat WhatsApp kosong. | Isi pesan awal sesuai paket yang dipilih. | `src/pages/website.astro` |
| 9 | Di HP, "tahun ke-2" terpotong jadi dua baris. | Pakai tanda hubung tanpa putus. | `src/pages/website.astro` |
| 10 | `bintik.webp` sudah tidak dipakai. | Hapus. | `public/bintik.webp` |

Wajib sebelum tayang: nomor 1 sampai 5, dan semua klaim di bagian 3 (dijawab atau diganti pilihan sementaranya).

## 3. Yang harus kamu jawab

Hermes tidak boleh menebak bagian ini. Kalau belum ada jawaban, pakai pilihan sementaranya.

| Pertanyaan | Yang diketahui | Sementara |
|---|---|---|
| **Pesan form Kontak dikirim ke mana?** | Butuh alamat yang menerima POST JSON: nama, email, subjek, pesan. | Form disembunyikan |
| **Harga website Rp3 juta dan Rp7 juta dipakai?** | Harga, biaya tahunan (Rp1.350.000 dan Rp3.450.000), dan isi paket diambil dari Desnet. | "Harga sesuai kebutuhan", daftar fitur ditahan |
| **Klien 350+ atau 1000+?** | Situs lama menulis dua-duanya. | Angkanya dihapus |
| **Server Indonesia dan Turki ada?** | Per 24 Desember, Turki habis di toko. Indonesia tidak ada di kategori VPS dan RDP. | Tulis 3 negara: Singapura, AS, Kanada |
| **Uptime 99,9% memang dijamin?** | Belum ada syarat atau ganti ruginya. | Hapus kata "jaminan" dan "dijamin" |
| **Foto restoran boleh dipakai?** | Lisensi belum jelas dan papan nama tempat aslinya terlihat. | Ganti foto yang lisensinya jelas |
| **Contoh website mau diganti hasil kerja asli?** | Tiga contoh sekarang cuma contoh. | Label "Contoh" tetap ada |

**Isi halaman legal yang perlu kamu tentukan:**

- Syarat garansi 7 hari, dan apakah berlaku untuk VPS, RDP, dan proxy
- Cara dan lama proses pengembalian dana
- Aturan pemakaian dan alasan akun diblokir
- Perpanjangan dan telat bayar
- Berapa lama data disimpan dan siapa yang ikut mengolahnya

Kalau form Kontak mau diaktifkan, halaman Privasi harus selesai dulu.

**Di toko, bukan di website ini:** saat dicek 24 Desember, paket custom VPS Linux, cPanel, DirectAdmin, dan RDP tertulis Rp1. Cek dan betulkan sebelum ada yang memesan. Harga di beranda lama juga beda dengan toko, misalnya VPS Rp45.000 dan Rp85.000.

## 4. Menjalankan di Hermes

Butuh Node.js 22.23.4 atau lebih baru. Jalankan di folder hasil ekstrak:

```
npm ci
npm run dev
```

Untuk membuat hasil jadi dan melihatnya:

```
npm run build
npm run preview
```

- **Alamat preview:** `http://localhost:4400` di komputer yang menjalankannya. Kalau Hermes ada di server lain, alamat ini tidak bisa langsung dibuka dari Mac.
- **Hasil jadi:** ada di folder `dist`.
- **Harga, kontak, tautan, dan paket:** hampir semuanya di `src/data/situs.ts`.
- **Penerima form:** isi `PUBLIC_FORM_URL` di file `.env`, lalu build ulang. Nilainya terbaca pengunjung, jadi jangan isi kunci rahasia.
- **Tes otomatis:** `npm run cek` saat preview jalan. Perlu Google Chrome. Tes halaman yang ditahan harus ikut disesuaikan.
- **Jangan jalankan `npm audit fix --force`.** Ada 5 celah di alat pembuat website (3 sedang, 2 tinggi), tapi perintah itu menurunkan Astro dari versi 7 ke 5. Tunggu pembaruan resminya.

## 5. Perintah siap tempel

**Perintah pertama**

```
Lanjutkan website Servermikro dari ZIP kode sumber ini. Baca
PANDUAN-LANJUTAN.md dan PRD.md dulu. Kalau keduanya berbeda, ikuti
panduan.

Kerjakan bagian 2, nomor 1 sampai 10. Untuk bagian 3, pakai pilihan
"Sementara" dan jangan menebak jawabannya. Kalau butuh foto pengganti,
tanya aku dulu.

Batas:
- Jangan ubah jarak, latar aurora, atau animasi kartu. Itu pilihanku.
- Jangan ubah harga hosting, server, dan proxy.
- Jangan publish, deploy, atau membuat pesanan di my.servermikro.com.
- Jangan jalankan npm audit fix --force.

Setelah selesai, build, lalu cek semua halaman di lebar 390 dan
1440 px. Pastikan tidak ada tautan ke halaman yang ditahan. Laporkan
yang berubah, yang gagal, dan yang belum dicek.
```

**Perintah kedua, setelah kamu punya jawaban**

```
Ini jawabanku untuk bagian 3 panduan:
- Penerima form Kontak:
- Harga dan isi paket website:
- Jumlah klien:
- Lokasi server:
- Uptime:
- Foto restoran:
- Contoh website:
- Isi halaman legal:

Terapkan yang terisi saja. Yang kosong tetap pakai pilihan sementara.
Build dan cek ulang. Jangan publish sebelum aku bilang boleh.
```

## 6. Pasang ke hosting

Pakai hasil build baru dari Hermes, bukan `servermikro-website.zip` yang lama.

1. **Cadangkan** isi servermikro.com yang sekarang.
2. Upload **isi** folder `dist` langsung ke `public_html`, bukan di dalam subfolder.
3. Pastikan `.htaccess` ikut. File ini tersembunyi, jadi nyalakan "Show Hidden Files". Aturannya untuk Apache atau LiteSpeed.
4. Jangan sentuh `my.servermikro.com` dan `status.servermikro.com`.
5. Nyalakan pengalihan ke HTTPS di panel hosting. `.htaccess` ini belum mengaturnya.

**Cek setelah terpasang:**

- [ ] `/hosting` terbuka tanpa `.html`, dan alamat ngawur menampilkan halaman 404
- [ ] Tombol cPanel, DirectAdmin, VPS, RDP, VPS NAT, dan proxy membuka halaman toko yang benar
- [ ] Harga di website sama dengan toko
- [ ] WhatsApp dan email terbuka dengan tujuan yang benar
- [ ] Kalau form aktif, kirim satu pesan percobaan dan pastikan masuk
- [ ] Dicoba di HP asli, termasuk Safari di iPhone

## 7. Yang belum dites

HP fisik, Safari, Firefox, pembaca layar, hosting asli, pengiriman form sungguhan, dan pembayaran di toko.
