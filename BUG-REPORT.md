# BUG REPORT — SauceDemo

**ID Bug:** BUG-001  
**Judul:** Data nama pembeli tidak terisi dengan benar pada akun problem_user  
**Aplikasi:** SauceDemo  
**Akun Pengujian:** problem_user  
**Browser:** Chromium, Firefox, WebKit  
**Prioritas:** Medium  

### Langkah Reproduksi
1. Buka https://www.saucedemo.com/.
2. Login menggunakan akun `problem_user` dan password `secret_sauce`.
3. Urutkan produk berdasarkan harga dari termurah.
4. Tambahkan Sauce Labs Backpack ke keranjang.
5. Buka keranjang dan pilih Checkout.
6. Isi First Name dengan `Elsa`, Last Name dengan `Wulandari`, dan Zip Code dengan `28711`.
7. Klik Continue.

### Hasil yang Diharapkan
Data pembeli masuk ke kolom yang sesuai dan aplikasi berpindah ke halaman Checkout: Overview.

### Hasil Aktual
Kolom First Name menampilkan `Wulandari`, sedangkan kolom Last Name kosong. Aplikasi menampilkan pesan `Error: Last Name is required` dan tidak berpindah ke halaman Overview.

### Bukti Pengujian
- `Bukti_11_Standard_User_Passed.png`
- `Bukti_12_Problem_User_Expected_Failure.png`

### Kesimpulan
Saya menemukan bug pada proses pengisian informasi pembeli menggunakan akun problem_user. Pengujian dengan standard_user berhasil, sedangkan problem_user mengalami kesalahan pengisian data pada proses checkout di ketiga browser.