
import { test, expect, PASSWORD } from './fixtures.js';

const pengguna = [
  {
    username: 'standard_user',
    nama: 'Standard User',
    expectedFail: false,
  },
  {
    username: 'problem_user',
    nama: 'Problem User',
    expectedFail: true,
  },
];

for (const data of pengguna) {
  test(`checkout menggunakan ${data.nama}`, async ({
    loginPage,
    inventoryPage,
    cartPage,
    checkoutPage,
    page,
  }) => {

    // Bug pada problem_user menyebabkan data Last Name
    // tidak terisi dengan benar sehingga test diharapkan gagal.
    if (data.expectedFail) {
      test.fail();
    }

    await loginPage.goto();
    await loginPage.login(data.username, PASSWORD);

    await inventoryPage.sortBy('lohi');
    await inventoryPage.addToCart('Sauce Labs Backpack');
    await inventoryPage.openCart();

    await cartPage.checkout();

    await checkoutPage.fillInformation({
      firstName: 'Elsa',
      lastName: 'Wulandari',
      postalCode: '28711',
    });

    await expect(page).toHaveURL(/checkout-step-two.html/);
    await expect(page.getByText('Checkout: Overview')).toBeVisible();
  });
}
