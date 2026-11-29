# Praktikum Otomasi Pengujian dengan Playwright

Pada praktikum ini, saya melakukan pengujian otomatis pada website SauceDemo menggunakan Playwright. Pengujian dilakukan untuk mencoba beberapa fitur yang tersedia, mulai dari login, pengurutan produk, keranjang belanja, hingga proses checkout.

## Teknologi yang Digunakan

- Playwright
- JavaScript
- Node.js
- Git dan GitHub
- GitHub Actions
- Website pengujian: [SauceDemo](https://www.saucedemo.com/)

## Struktur Folder Proyek

```text
pw-saucedemo/
├── .github/
│   └── workflows/
│       └── playwright.yml
├── bukti/
│   ├── Bukti_Tugas1_21_Passed.png
│   └── Problem_User_6_Passed.png
├── pages/
│   ├── LoginPage.js
│   ├── InventoryPage.js
│   ├── CartPage.js
│   └── CheckoutPage.js
├── tests/
│   ├── 01-login-pertama.spec.js
│   ├── fixtures.js
│   ├── login.spec.js
│   ├── checkout.spec.js
│   ├── keranjang-sorting.spec.js
│   └── problem-user.spec.js
├── BUG-REPORT.md
├── playwright.config.js
├── package.json
├── package-lock.json
└── README.md
```

## Instalasi

Clone repository:

```bash
git clone https://github.com/elsaw7460-rgb/pw-saucedemo-6304240036.git
```

Masuk ke folder proyek:

```bash
cd pw-saucedemo-6304240036
```

Install dependencies:

```bash
npm install
```

Install browser Playwright:

```bash
npx playwright install
```

## Menjalankan Pengujian

Menjalankan seluruh pengujian:

```bash
npx playwright test
```

Menjalankan pengujian pada browser Chromium:

```bash
npx playwright test --project=chromium
```

Menjalankan pengujian pada browser Firefox:

```bash
npx playwright test --project=firefox
```

Menjalankan pengujian pada browser WebKit:

```bash
npx playwright test --project=webkit
```

Menjalankan pengujian khusus checkout:

```bash
npx playwright test tests/checkout.spec.js
```

Menjalankan pengujian akun problem_user:

```bash
npx playwright test tests/problem-user.spec.js
```

## Melihat Laporan HTML

Untuk melihat hasil pengujian dalam bentuk laporan HTML, jalankan perintah:

```bash
npx playwright show-report
```

## Fitur Pengujian

Pengujian otomatis yang dibuat mencakup beberapa fitur berikut:

- Login menggunakan akun SauceDemo.
- Menambahkan produk ke keranjang.
- Menghapus produk dari keranjang.
- Mengurutkan produk berdasarkan harga dan nama.
- Melakukan proses checkout.
- Memeriksa validasi ketika data checkout tidak lengkap.
- Menguji akun `standard_user` dan `problem_user`.

## GitHub Actions

Pengujian otomatis juga dijalankan menggunakan GitHub Actions. Workflow dibuat agar pengujian berjalan ketika ada push ke branch `main` atau pull request.

Pengujian dijalankan pada tiga browser, yaitu Chromium, Firefox, dan WebKit. Hasil pengujian disimpan sebagai artifact agar dapat diperiksa kembali.

![Playwright Tests](https://github.com/elsaw7460-rgb/pw-saucedemo-6304240036/actions/workflows/playwright.yml/badge.svg)

## Hasil Pengujian

Dari pengujian yang sudah saya jalankan, file `checkout.spec.js` menghasilkan 21 passed dari tiga browser, yaitu Chromium, Firefox, dan WebKit.

File `keranjang-sorting.spec.js` menghasilkan 12 passed dari tiga browser. Pengujian pada file `problem-user.spec.js` menghasilkan 6 passed. Pada pengujian ini, kegagalan akun `problem_user` memang diharapkan karena terdapat masalah pada kolom Last Name, sehingga ditandai menggunakan `test.fail()`.

Setelah seluruh pengujian dijalankan, hasil akhirnya menunjukkan 60 passed.

Pengujian melalui GitHub Actions juga berhasil dijalankan pada ketiga browser.

## Repository GitHub

https://github.com/elsaw7460-rgb/pw-saucedemo-6304240036