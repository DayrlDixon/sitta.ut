# SITTA UT - Stock and Tracking Management

Aplikasi sederhana yang dibangun dengan HTML, CSS, dan Vanilla JavaScript. Sistem pelacakan dan manajemen stok sederhana untuk Unit Pendukung Pembelajaran dan Pengajaran (UT) Universitas Indonesia. Repositori ini dibuat untuk penyelesaian Mata Kuliah Pemrograman Website di Universitas Terbuka.

## Project Structure

```
sitta-ut/
│
├── login.html          # Halaman login (titik masuk)
├── dashboard.html      # Dasbor dengan sapaan dan statistik
├── tracking.html       # Tracking pengiriman page
├── stock.html          # Halaman manajemen stok (alias untuk stok.html)
├── stok.html           # Halaman manajemen stok
│
├── css/
│   └── style.css       # Lembar gaya utama
│
├── js/
│   ├── data.js         # Data pengguna dan data pelacakan
│   ├── dataBahanAjar.js # Bahan ajar/material data
│   └── script.js       # Logika JavaScript utama
│
├── assets/
│   └── images/         # Aset gambar (sampul, ikon)
│       ├── pengantar_komunikasi.jpg
│       ├── manajemen_keuangan.jpg
│       ├── kepemimpinan.jpg
│       ├── mikrobiologi.jpg
│       ├── paud_perkembangan.jpeg
│       └── ut.png
│
└── README.md           # berkas penjelasan website
```

## kumpulan Teknologi yang digunakan

- **Frontend:** HTML5, CSS3, Vanilla JavaScript
- **Notifikasi:** SweetAlert2 (CDN)
- **Ikon:** Font Awesome 4.7 (CDN)
- **Penyimpanan:** LocalStorage untuk manajemen sesi

## Installasi nya disini

1. 1. Kloning repositori ini:

```bash

`git clone https://github.com/DayrlDixon/sitta.ut/`

```

2. Masuk ke direktori proyek:

```bash
`cd sitta-ut`

```

3. Buka `login.html` di browser web Anda menggunakan Live Server atau server HTTP lainnya

## Fitur

- **Sistem Login** - Otentikasi pengguna dengan beberapa akun
- **Dasbor** - Sapaan berdasarkan waktu, ikhtisar statistik
- **Manajemen Stok** - Melihat, menambah, dan mengelola bahan ajar (bahan pengajaran)
- **Sistem Pelacakan** - Melacak pengiriman dengan timeline perjalanan yang detail
- **Desain Responsif** - Berfungsi di desktop, tablet, dan perangkat seluler
- **Penyimpanan Lokal** - Persistensi sesi menggunakan localStorage browser

## Kredensial Login

Uji aplikasi dengan kredensial berikut:

```
Email: rina@ut.ac.id         | Password: rina123
Email: agus@ut.ac.id         | Password: agus123
Email: siti@ut.ac.id         | Password: siti123
Email: doni@ut.ac.id         | Password: doni123
Email: admin@ut.ac.id        | Password: admin123
```

## Halaman

### 1. Halaman Login (`login.html`)
- Otentikasi email dan kata sandi
- Validasi formulir
- Tautan lupa kata sandi dan pendaftaran (popup demo)
- Pengalihan ke dasbor setelah login berhasil

### 2. Dasbor (`dashboard.html`)
- Ucapan selamat yang dipersonalisasi berdasarkan waktu
- Kartu statistik yang menampilkan:

- Total Bahan Ajar
- Pengiriman Aktif
- Total Stok
- Jumlah Pengguna
- Menu navigasi ke halaman lain
- Fungsi logout

### 3. Manajemen Stok (`stock.html` atau `stok.html`)
- Formulir untuk menambahkan entri bahan ajar baru
- Tabel yang menampilkan semua bahan yang tersedia dengan:

- Kode Barang (Kode Bahan)
- Nama Barang (Nama Bahan)
- Kuantitas Stok
- Kode Lokasi
- Tautan gambar sampul
- Gambar sampul untuk referensi visual

### 4. Halaman Pelacakan (`tracking.html`)
- Pencarian pengiriman berdasarkan nomor DO
- Menampilkan detail pengiriman:

- Nama Penerima

- Status

- Kurir/Ekspedisi

- Tanggal Pengiriman

- Riwayat Perjalanan dengan Cap Waktu
- Visualisasi Garis Waktu Kemajuan Pengiriman

## Struktur Data

### data pengguna (`js/data.js`)
```javascript
{
  id: 1,
  nama: "User Name",
  email: "user@ut.ac.id",
  password: "password123",
  role: "UPBJJ-UT",
  lokasi: "Location"
}
```

### Data Bahan Ajar (`js/dataBahanAjar.js`)
```javascript
{
  kodeBarang: "ASIP4301",
  namaBarang: "Material Name",
  jenisBarang: "BMP",
  edisi: "3",
  stok: 548,
  kodeLokasi: "0TMP01",
  cover: "img/image.jpg"
}
```

### Data Pengiriman (`js/data.js`)
```javascript
{
  nomorDO: "2023001234",
  nama: "Recipient Name",
  status: "Dalam Perjalanan",
  ekspedisi: "JNE",
  tanggalKirim: "2025-08-25",
  paket: "0JKT01",
  total: "Rp 180.000",
  perjalanan: [
    {
      waktu: "2025-08-25 10:12:20",
      keterangan: "Status description"
    }
  ]
}
```

## Fungsi JavaScript

### Otentikasi
- `setupLoginForm()` - Menangani pengiriman formulir login
- `checkLoginStatus()` - Memverifikasi sesi pengguna

### Dasbor
- Menampilkan ucapan selamat yang dipersonalisasi berdasarkan waktu
- Menampilkan statistik pengguna

### Pelacakan
- Event listener `findBtn` - Mencari data pelacakan berdasarkan nomor DO
- Menampilkan timeline pengiriman

### Manajemen Stok
- Menampilkan tabel bahan ajar secara dinamis
- Pengiriman formulir untuk menambahkan bahan baru
- Notifikasi menggunakan SweetAlert2

## Dukungan Browser

- Chrome (terbaru)
- Firefox (terbaru)
- Safari (terbaru)
- Edge (terbaru)

## Catatan Pengembangan

- Semua data disimpan dalam array JavaScript (bukan di database)
- LocalStorage hanya digunakan untuk manajemen sesi
- Untuk produksi, hubungkan ke API backend
- Tambahkan lapisan database untuk persistensi data
- Implementasikan otentikasi sisi server
- Tambahkan kontrol akses berbasis peran (RBAC)

## Peningkatan di Masa Depan

- [ ] Integrasi API Backend
- [ ] Implementasi Basis Data (MySQL/MongoDB)
- [ ] Pencarian dan Pemfilteran Lanjutan
- [ ] Fungsionalitas Ekspor (PDF/Excel)
- [ ] Notifikasi Real-time
- [ ] Dukungan Multibahasa
- [ ] Mode Gelap
- [ ] Versi Aplikasi Seluler

## Lisensi

Proyek ini bersifat open source dan tersedia untuk tujuan pendidikan.

## Penulis

Dibuat untuk Universitas Terbuka - Kursus Pemrograman Website

## Dukungan

Untuk masalah atau pertanyaan, silakan buat issue di repositori atau hubungi administrator.

---

**Terakhir Diperbarui:** 3 Mei 2026

