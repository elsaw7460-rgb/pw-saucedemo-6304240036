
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
  test(`pengujian login dan produk: ${data.nama}`, async ({
    loginPage,
    inventoryPage,
    page,
  }) => {
    await loginPage.goto();
    await loginPage.login(data.username, PASSWORD);

    await expect(page).toHaveURL(/inventory.html/);
    await expect(inventoryPage.title).toHaveText('Products');

    await inventoryPage.sortBy('lohi');

    await expect(inventoryPage.itemNames).toHaveCount(6);
  });
}
