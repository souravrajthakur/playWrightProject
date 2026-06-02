const {test, expect} = require('@playwright/test');

test('Playwright assignment 1', async ({page}) => {
    await page.goto('https://rahulshettyacademy.com/client/auth/login');
    await page.locator('.btn1').first().click();
    await page.locator('#firstName').fill('Sourav');
    await page.locator('#lastName').fill('Rajthakur');
    await page.locator('#userEmail').fill('souravrajthakur@gmail.com');
    await page.locator('#userMobile').fill('9876543210');
    await page.locator('#userPassword').fill('Learning@830$3mK2');
    await page.locator('#confirmPassword').fill('Learning@830$3mK2');
    await page.locator('[type="checkbox"]').click();
    await page.locator('#login').first().click();
    await page.locator('.text-reset').click();
    await page.locator('#userEmail').fill('souravrajthakur@gmail.com');
    await page.locator('#userPassword').fill('Learning@830$3mK2');
    await page.locator('#login').click();
    console.log(await page.locator('.card-body').first().textContent());
})
;