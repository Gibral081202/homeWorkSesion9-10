const { Builder, By, until } = require('selenium-webdriver');
const assert = require('assert');

describe('SauceDemo Automation Task - Sesi 10 Hooks', function () {
  let driver;

  before(async function () {
    console.log('--- SETUP: Membuka Browser Chrome ---');
    driver = await new Builder().forBrowser('chrome').build();
  });

  
  beforeEach(async function () {
    console.log(`\n[->] Memulai Eksekusi Test Case...`);
  });


  afterEach(async function () {
    console.log(`[OK] Test Case Selesai Dieksekusi.`);
    await driver.sleep(1000); 
  });

  
  after(async function () {
    console.log('\n--- TEARDOWN: Menutup Browser ---');
    await driver.quit();
  });


  it('Sukses Login ke SauceDemo', async function () {
    await driver.get('https://www.saucedemo.com');

    let inputUsername = await driver.findElement(By.css('[data-test="username"]'));
    let inputPassword = await driver.findElement(By.xpath('//*[@data-test="password"]'));
    let buttonLogin = await driver.findElement(By.className('submit-button btn_action'));

    await inputUsername.sendKeys('standard_user');
    await inputPassword.sendKeys('secret_sauce');
    await buttonLogin.click();

    let title = await driver.getTitle();
    assert.strictEqual(title, 'Swag Labs');
  });

  it('Urutkan Produk dari A-Z', async function () {
    let sortDropdown = await driver.findElement(By.className('product_sort_container'));
    await sortDropdown.click();

    let optionAZ = await driver.findElement(By.css('option[value="az"]'));
    await optionAZ.click();

    let firstProduct = await driver.findElement(By.className('inventory_item_name'));
    let productName = await firstProduct.getText();
    assert.strictEqual(productName, 'Sauce Labs Backpack');
  });

});