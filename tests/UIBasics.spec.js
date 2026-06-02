const {test,expect}=require('@playwright/test');

test('First playwright test1',async ({browser})=>{
    const context= await browser.newContext();
    const page=await context.newPage();
    await page.goto('https://www.facebook.com/');
});

test('First playwright test2',async ({page})=>{
    
    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
    await page.title();
    const userName=page.locator('#username');
    const password=page.locator('#password');
    const signIn=page.locator('#signInBtn');
    const cardTitles=page.locator('.card-body a');
    await page.locator('#username').fill('souravrajthakur');
    await page.locator('#password').fill('Learning@830$3mK2');
    await page.locator('#signInBtn').click();
    console.log(await page.locator("[style*='block']").textContent());
    await expect(page.locator("[style*='block']")).toContainText('Incorrect');
    await userName.fill("");
    await userName.fill('rahulshettyacademy');
    await signIn.click();
    console.log(await cardTitles.first().textContent());
    console.log(await cardTitles.nth(1).textContent());
    console.log(await cardTitles.last().textContent());
    //wait untill all the network calls are finished
    await page.waitForLoadState('networkidle');
    //It will wait for the first card title to be visible on the page
    await cardTitles.first().waitFor();
    console.log(await cardTitles.allTextContents()); 
});

test('First playwright test3',async ({page})=>{
    
    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
    const userName=page.locator('#username');
    const password=page.locator('#password');
    const signIn=page.locator('#signInBtn');
    const select=page.locator('select.form-control');
    const radioButtons=page.locator('.radiotextsty');
    const okayButton=page.locator('#okayBtn');
    const documentLink=page.locator('a[href*="documents-request"]');
    await expect(documentLink).toHaveAttribute('class','blinkingText');
    await userName.fill('rahulshettyacademy');
    await password.fill('Learning@830$3mK2');
    await select.selectOption('consult');
    await radioButtons.nth(1).click();
    await okayButton.click();
    expect(radioButtons.nth(1)).toBeChecked();
    console.log(await radioButtons.nth(1).textContent());
    await signIn.click();
    //await page.pause();
    });

test('First playwright test4',async ({browser})=>{
    const context= await browser.newContext();
    const page=await context.newPage();
    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
    const documentLink=page.locator('[href*="documents-request"]');
    const [newPage]=await Promise.all([
        context.waitForEvent('page'),
        documentLink.click()
    ]);
    const text =await newPage.locator('.red').textContent();
    const arrayText = text.split('@');
    const domain = arrayText[1].split(' ')[0];
    const user=domain.split('.')[0];
    console.log(user);
    await page.locator('#username').fill(user);
    //await page.pause();
    console.log(await page.locator('#username').inputValue());
    });