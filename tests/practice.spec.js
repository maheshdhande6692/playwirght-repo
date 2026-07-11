//Nvaigate to URL, get the URL,wait for 1 sec, page title, page screenshot, 

const {test} = require ('@playwright/test')

test('practice', async({page})=>
    {
        await page.goto("https://www.google.com");
        await page.waitForTimeout(1000);
        const currentUrl = await page.url();
        console.log('The current URL is:', currentUrl)
        const pageTitle = await page.title();
        console.log('The page title is:', pageTitle);
        const snippt = await page.screenshot({path: 'E:\\Playwright\\screenshot\\google1.png'})

    }


)