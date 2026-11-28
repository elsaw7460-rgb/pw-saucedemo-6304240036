
import { test, expect } from './fixtures.js';

test.describe('Pengujian keranjang dan sorting', () => {

  test('menghapus satu produk dari keranjang', async ({
    loggedIn, inventoryPage,
  }) => {
    await inventoryPage.addToCart('Sauce Labs Backpack');
    await inventoryPage.addToCart('Sauce Labs Bike Light');

    await expect(inventoryPage.cartBadge).toHaveText('2');

    await inventoryPage.removeFromCart('Sauce Labs Backpack');

    await expect(inventoryPage.cartBadge).toHaveText('1');
  });

  test('menghapus semua produk dari keranjang', async ({
    loggedIn, inventoryPage,
  }) => {
    await inventoryPage.addToCart('Sauce Labs Backpack');

    await expect(inventoryPage.cartBadge).toHaveText('1');

    await inventoryPage.removeFromCart('Sauce Labs Backpack');

    await expect(inventoryPage.cartBadge).toBeHidden();
  });

  test('mengurutkan nama produk dari Z ke A', async ({
    loggedIn, inventoryPage,
  }) => {
    await inventoryPage.sortBy('za');

    const nama = await inventoryPage.itemNames.allTextContents();
    const urut = [...nama].sort((a, b) => b.localeCompare(a));

    expect(nama).toEqual(urut);
  });

  test('mengurutkan harga dari tertinggi', async ({
    loggedIn, inventoryPage,
  }) => {
    await inventoryPage.sortBy('hilo');

    const teks = await inventoryPage.itemPrices.allTextContents();
    const harga = teks.map((t) => parseFloat(t.replace('$', '')));
    const urut = [...harga].sort((a, b) => b - a);

    expect(harga).toEqual(urut);
  });

});
