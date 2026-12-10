import {test,expect} from "@playwright/test"
const url = "https://playwright.dev/"
//.png with fullPage,.png with clip(x,y,width and height attributes,.jpg format with quality,)
test("Viewport Screenshot", async ({page})=>{
    await page.goto(url)
    await page.screenshot({
        path:'Screenshot/01-viewport.png',
        clip:{
            x:100,
            y:100,
            height:400,
            width:700
        }
    })
})
//locator.screenshot({path:''})
test("Logo Screenshot", async ({page},testInfo)=>{
    await page.goto(url)
    const playwright_logo = page.getByAltText('Playwright logo',{exact:true})
    await playwright_logo.screenshot({
        path:`Screenshot/${testInfo.title}.png`,
    })
})
//screenshot after scrolling
test("Scrolled page screenshot", async({page},testInfo)=>{
    await page.goto(url)
    await page.evaluate(()=>{
        window.scrollBy(0,4000)
    })
    await page.screenshot({path:`Screenshot/${testInfo.title}.png`})
})
test("Masking elements", async ({page},testInfo)=>{
    await page.goto(url)
    await page.screenshot({
        path:`Screenshot/${testInfo.title}.png`,
        mask:[page.locator('.DocSearch-Button')]
    })
})
test.skip("@sanity Hiding Caret elements", async ({page},testInfo)=>{
    await page.goto(url)
    await page.keyboard.press('/')
    await page.screenshot({
        path:`Screenshot/${testInfo.title}.png`,
        caret:"hide"
    })
})
//omitBackground Property works with .png file only
test("@regression@sanity omitBackground", async ({page},testInfo)=>{
    await page.goto(url)
    await page.keyboard.press('/')
    await page.screenshot({
        path:`Screenshot/${testInfo.title}.png`,
        omitBackground:true
    })
})
//To protect old images we can use Date.now() to generate files 
test("@regression@smoke omitBackground", async ({page},testInfo)=>{
    await page.goto(url)
    await page.keyboard.press('/')
    const timeStamp = Date.now()
    await page.screenshot({
        path:`Screenshot/${testInfo.title}${timeStamp}.png`,
        omitBackground:true
    })
})
//Using buffer to store the image tempararily and attach it to the report directly
test("@regression@smoke Using buffer and attach the image to the report", async ({page},testInfo)=>{
    await page.goto(url)
    await page.keyboard.press('/')
    const timeStamp = Date.now()
    const image_Buffer = await page.screenshot()
    await testInfo.attach('Attaching Screenshot image to the report directly',{
        body:image_Buffer,
        contentType:'image/png'
    })
})
