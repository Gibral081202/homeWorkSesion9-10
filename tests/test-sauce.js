const { Builder, By, until } = require('selenium-webdriver'); // [cite: 503]
const assert = require('assert'); // [cite: 505]

describe('SauceDemo Automation Task', function () { // [cite: 508]
  let driver; // [cite: 515]

  // Setup browser sebelum test berjalan
  before(async function () {
    driver = await new Builder().forBrowser('chrome').build(); // [cite: 516]
  });

  // Quit browser setelah test selesai
  after(async function () {
    await driver.quit(); // [cite: 520]
  });

  it('Sukses Login ke SauceDemo', async function () {
    // Navigasi ke target URL
    await driver.get('https://www.saucedemo.com'); // [cite: 517]

    // Definisi Element Locators
    let inputUsername = await driver.findElement(By.css('[data-test="username"]')); // [cite: 575]
    let inputPassword = await driver.findElement(By.xpath('//*[@data-test="password"]')); // [cite: 575]
    let buttonLogin = await driver.findElement(By.className('submit-button btn_action')); // [cite: 575]

    // Action: Input teks dan klik
    await inputUsername.sendKeys('standard_user'); // [cite: 577]
    await inputPassword.sendKeys('secret_sauce'); // [cite: 579]
    await buttonLogin.click(); // [cite: 581]

    // Assertion: Validasi keberhasilan login dengan mengecek judul halaman (title)
    let title = await driver.getTitle();
    assert.strictEqual(title, 'Swag Labs'); // [cite: 619]
    
    // Assertion: Validasi elemen produk ter-display di halaman
    let productsTitle = await driver.findElement(By.className('title'));
    let isTitleDisplayed = await productsTitle.isDisplayed(); // [cite: 625, 627]
    assert.strictEqual(isTitleDisplayed, true); // [cite: 618]
  });

  it('Urutkan Produk dari A-Z', async function () {
    // Action: Pilih item pada dropdown [cite: 553]
    let sortDropdown = await driver.findElement(By.className('product_sort_container'));
    await sortDropdown.click(); // [cite: 570]
    
    // Mencari elemen opsi A to Z dan melakukan klik
    let optionAZ = await driver.findElement(By.css('option[value="az"]'));
    await optionAZ.click(); // [cite: 570]

    // Assertion: Memastikan item pertama setelah diurutkan adalah "Sauce Labs Backpack"
    let firstProduct = await driver.findElement(By.className('inventory_item_name'));
    let productName = await firstProduct.getText();
    assert.strictEqual(productName, 'Sauce Labs Backpack'); // [cite: 618]
  });
});