import {test,expect} from "@playwright/test"

test.describe("Launching URL",  ()=>{
     const url = 'https://www.bstackdemo.com/'
    test.beforeEach("Launching website", async ({page})=>{
        await page.goto(url)
        await expect(page).toHaveURL(url)
    })
    test.afterEach("closing website", async ({page})=>{
        await page.close()
    })
    test("First Scenario", async ({page})=>{
        await page.locator('select').selectOption({value:'lowestprice'})
        await expect(page.locator('select')).toHaveValue('lowestprice')

    })
    test.only("Get Product prices", async ({ page }) => {

    const priceLocator = page.locator(
        "//div[@class='shelf-item__price']/div[1]//b"
    );

    await priceLocator.first().waitFor();

    const prices = await priceLocator.allInnerTexts();

    console.log(prices);

});
})