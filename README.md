# KatalogMerch (Nusantara Pulse Merchandise)
Aplikasi katalog merchandise sederhana yang dibangun menggunakan **React Native** dan **Expo**. Aplikasi ini menampilkan daftar produk resmi organisasi **Nusantara Pulse** lengkap dengan gambar, harga, deskripsi singkat, serta status ketersediaan stok.

## Identitas Pembuat
- Nama : Bryan Stevenson Leonardo
- Nim : 253303620006
- Program Studi : Sistem Informasi

## Fitur Utama

- **Daftar Katalog Merchandise:** Menampilkan 6 produk merchandise resmi menggunakan `ScrollView` dan perulangan `.map()` pada komponen terpisah `KartuMerchandise`.
- **Informasi Produk Lengkap:** Setiap kartu menampilkan foto produk, nama barang, harga, dan deskripsi singkat.
- **Status Ketersediaan Stok:** Mendukung penanda status stok (`adaStok: true/false`) untuk membedakan produk yang tersedia dan yang habis.
- **Header Modern & Responsif:** Menggunakan `StatusBar` transparan dan padding atas otomatis berdasarkan platform (`Platform.OS === 'android' ? (StatusBar.currentHeight || 24) + 16 : 48`) agar header biru (`#1e40af`) dengan sudut membulat tidak tertutup jam/status bar HP.
- **Komponen Modular:** Memisahkan tampilan kartu produk ke dalam komponen `components/KartuMerchandise.js` sehingga kode lebih rapi dan mudah dikelola.


## Teknologi yang Digunakan

- [React Native](https://reactnative.dev/)
- [Expo](https://expo.dev/)
- JavaScript

## Struktur Folder

```text
KatalogMerch/
├── .expo/
├── assets/
│   ├── android-icon-background.png
│   ├── android-icon-foreground.png
│   ├── android-icon-monochrome.png
│   ├── favicon.png
│   ├── gantungan_kunci.jpg
│   ├── icon.png
│   ├── kaos.jpg
│   ├── lanyard.jpg
│   ├── splash-icon.png
│   ├── stiker.jpg
│   ├── totebag.jpg
│   └── tumbler.jpg
├── components/
│   └── KartuMerchandise.js
├── .gitignore
├── AGENTS.md
├── App.js
├── app.json
├── index.js
├── LICENSE
├── package-lock.json
├── package.json
└── README.md
```

## Cara Menjalankan Proyek

1. **Clone repositori ini**
   ```bash
   git clone [https://github.com/BryanSL32/KatalogMerch.git]
   ```

2. **Masuk ke direktori proyek**
   ```bash
   cd KatalogMerch
   ```

3. **Instal dependensi**
   ```bash
   npm install
   ```

4. **Jalankan server Expo**
   ```bash
   npx expo start
   ```

5. **Buka aplikasi**
   - Pindai kode QR menggunakan aplikasi **Expo Go** di perangkat Android atau iOS.
   - Atau tekan `a` untuk membuka di emulator Android, `i` untuk simulator iOS, dan `w` untuk menjalankan di browser web.

## Challenges & Solutions

- **Tantangan 1: Kode UI menumpuk di satu file (`App.js`)**
  - **Solusi:** Memecah 5 bagian antarmuka utama menjadi komponen modular di dalam folder `components/` (`Header.js`, `ServiceGrid.js`, `PromoBanner.js`, `MerchantsSection.js`, dan `BottomNavigation.js`) sehingga kode lebih rapi dan mudah dikelola.

- **Tantangan 2: Tampilan header/navigasi bawah tertutup StatusBar atau *home indicator***
  - **Solusi:** Menyesuaikan `paddingTop` pada `Header.js` dan `paddingBottom` pada `BottomNavigation.js` menggunakan pengecekan `Platform.OS` (Android vs iOS) agar tata letak tetap aman di berbagai perangkat.

- **Tantangan 3: Sinkronisasi repositori GitHub (`[rejected] fetch first`)**
  - **Solusi:** Menarik perubahan terbaru dari remote repository terlebih dahulu menggunakan perintah `git pull origin master` sebelum melakukan `git push` kembali.

## Screenshot dari Handphone
<img width="280" alt="tp5 1 (1)" src="https://github.com/user-attachments/assets/544f4332-25d9-40b8-93df-9ef275321cca" />
<img width="280" alt="tp5 (1)" src="https://github.com/user-attachments/assets/86134e44-0899-4d1b-b55b-76607793da78" />



