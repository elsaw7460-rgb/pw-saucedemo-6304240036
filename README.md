# Praktikum Otomasi Pengujian dengan Playwright

![Playwright Tests](https://github.com/elsaw7460-rgb/pw-saucedemo-6304240036/actions/workflows/playwright.yml/badge.svg)

Pada praktikum ini, saya melakukan pengujian otomatis pada website SauceDemo menggunakan Playwright. Pengujian ini dilakukan untuk mencoba beberapa fitur yang tersedia, mulai dari login sampai proses pembelian produk.

## Teknologi yang Digunakan

- Node.js
- Playwright
- JavaScript
- GitHub Actions

## Struktur Folder

```text
pw-saucedemo/
├── .github/
│   └── workflows/
│       └── playwright.yml
├── pages/
│   ├── LoginPage.js
│   ├── InventoryPage.js
│   ├── CartPage.js
│   └── CheckoutPage.js
├── tests/
│   ├── fixtures.js
│   ├── login.spec.js
│   ├── checkout.spec.js
│   └── problem-user.spec.js
├── playwright.config.js
├── package.json
├── package-lock.json
└── README.md
```

## Cara Instalasi

Sebelum menjalankan pengujian, instal terlebih dahulu package yang dibutuhkan dengan perintah berikut:

```bash
npm install
npx playwright install
```

## Cara Menjalankan Pengujian

Untuk menjalankan semua pengujian, gunakan perintah:

```bash
npx playwright test
```

Jika ingin menjalankan pengujian pada browser tertentu, gunakan perintah berikut:

```bash
npx playwright test --project=chromium
npx playwright test --project=firefox
npx playwright test --project=webkit
```

Untuk melihat hasil pengujian dalam bentuk laporan HTML, jalankan perintah:

```bash
npx playwright show-report
```

## Fitur yang Diuji

Beberapa fitur yang saya uji pada website SauceDemo antara lain:

1. Proses login menggunakan akun yang benar maupun salah.
2. Penggunaan beberapa jenis akun pengguna.
3. Menambahkan produk ke keranjang belanja.
4. Menghapus produk yang sudah dimasukkan ke keranjang.
5. Mengurutkan produk berdasarkan nama dan harga.
6. Melakukan checkout dengan data yang lengkap maupun kosong.

## Pengujian dengan GitHub Actions

Selain menjalankan pengujian melalui CMD, saya juga menggunakan GitHub Actions agar pengujian dapat berjalan secara otomatis. Pada workflow yang dibuat, pengujian dijalankan menggunakan tiga browser, yaitu Chromium, Firefox, dan WebKit.

Setiap browser menjalankan pengujian masing-masing dan menghasilkan laporan yang dapat dilihat melalui GitHub Actions.

## Hasil Pengujian

Dari pengujian yang sudah saya jalankan, terdapat 21 pengujian pada file `checkout.spec.js` yang berhasil dijalankan menggunakan Chromium, Firefox, dan WebKit.

Saya juga menjalankan pengujian pada file `problem-user.spec.js` dengan hasil 6 passed. Pengujian ini menggunakan akun `standard_user` dan `problem_user` pada ketiga browser. Pada akun `