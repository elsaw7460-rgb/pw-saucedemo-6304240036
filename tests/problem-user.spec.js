
import { test, expect, PASSWORD } from './fixtures.js';

const akun = [
  {
    username: 'standard_user',
    nama: 'Standard User',
  },
  {
    username: 'problem_user',
    nama: 'Problem User',
  },
];

for (const data of akun) {
  test(`pengujian checkout: ${data.nama}`, async ({
    loginPage,
    inventoryPage,
    cartPage,
    checkoutPage,
    page,
  }) => {
    // Menandai kegagalan yang sudah diketahui pada problem_user
    test.fail(data.username === 'problem_user');

    // Login
    await loginPage.goto();
    await loginPage.login(data.username, PASSWORD);

    await expect(page).toHaveURL(/inventory.html/);
    await expect(inventoryPage.title).toHaveText('Products');

    // Urutkan harga dari termurah
    await inventoryPage.sortBy('lohi');

    // Tambahkan produk ke keranjang
    await inventoryPage.addToCart('Sauce Labs Backpack');
    await inventoryPage.openCart();

    await expect(cartPage.items).toHaveText([
      'Sauce Labs Backpack',
    ]);

    // Lanjut ke checkout
    await cartPage.checkout();

    // Isi informasi pembeli
    await checkoutPage.fillInformation({
      firstName: 'Elsa',
      lastName: 'Wulandari',
      postalCode: '28711',
    });

    // Periksa halaman Checkout Overview
    await expect(page).toHaveURL(/checkout-step-two.html/);
    await expect(page.getByTestId('title')).toHaveText(
      'Checkout: Overview'
    );
  });
}
