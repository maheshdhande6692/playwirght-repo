//This is a test case to open the chromium browser

const {test} = require('@playwright/test');

test('FirstCase',async({page})=>
    {
        await page.goto("https://www.google.com");
        await page.waitForTimeout(1000);
        const currentUrl = page.url();
        console.log('The current URL is:', currentUrl);
        console.log('The title of the page is', await page.title());
        await page.screenshot({path: 'E:\\Playwright\\screenshot\\google.jpg'})
    }
)