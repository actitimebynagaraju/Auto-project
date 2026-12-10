import {test,expect} from "@playwright/test"

    test.beforeEach("Open the URL", async({page})=>{
        await page.goto("https://www.worldometers.info/geography/flags-of-the-world/")
    })
    test.afterEach("Close the URL", async({page})=>{
        await page.close()
    })
test("Scroll the position using scrollTo()", async ({page})=>{
    await page.evaluate(()=>{
        window.scrollBy(0,4000)   
    })
    const scroll_position = await page.evaluate(()=>window.scrollY)
    console.log(scroll_position)
})
test.only("scrollIntoViewIfNeeded()", async ({page})=>{
    const element = page.getByAltText('Flag of India')
    await element.scrollIntoViewIfNeeded()
    await page.waitForTimeout(5000)
})
