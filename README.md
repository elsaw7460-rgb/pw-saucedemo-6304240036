
# Praktikum Otomasi Pengujian dengan Playwright

Proyek ini dibuat untuk praktikum Pengujian dan Pemeliharaan Perangkat Lunak menggunakan Playwright pada website SauceDemo.

![Playwright Tests](https://github.com/elsaw7460-rgb/pw-saucedemo-6304240036/actions/workflows/playwright.yml/badge.svg)

## Teknologi
- Node.js
- Playwright
- JavaScript
- GitHub Actions

## Instalasi

```bash
npm install
npx playwright install
```

## Menjalankan Pengujian

Menjalankan seluruh pengujian:

```bash
npx playwright test
```

Menjalankan pengujian pada browser tertentu:

```bash
npx playwright test --project=chromium
npx playwright test --project=firefox
npx playwright test --project=webkit
```

Membuka laporan HTML:

```bash
npx playwright show-report
```

## Cakupan Pengujian

1. Login berhasil dan gagal.
2. Pengujian beberapa akun pengguna.
3. Menambahkan dan menghapus produk dari keranjang.
4. Pengurutan nama dan harga produk.
5. Proses checkout berhasil dan gagal.
6. Pengujian pada Chromium, Firefox, dan WebKit.

## GitHub Actions

Pengujian otomatis dijalankan menggunakan GitHub Actions melalui file `.github/workflows/playwright.yml`.

Workflow menggunakan `strategy.matrix` untuk menjalankan pengujian secara terpisah pada tiga browser:

- Chromium
- Firefox
- WebKit

Setiap browser menghasilkan artifact laporan HTML dengan nama masing-masing.

## Hasil Pengujian

Pengujian lokal sebelumnya menghasilkan 51 test berhasil pada tiga browser. Pengujian GitHub Actions juga berhasil dijalankan pada ketiga browser.
