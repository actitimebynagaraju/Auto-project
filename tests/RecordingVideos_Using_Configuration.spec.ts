import {test,expect,chromium} from "@playwright/test"
const url = "https://www.demoblaze.com/index.html"
test("Recording test video from the video", async({},testInfo)=>{
    const browser = await chromium.launch()
    const context = await browser.newContext()
    const page = await context.newPage();
    await page.goto(url)
    await page.getByRole('link',{name:'Log in'}).click()
    await expect(page.locator('#logInModalLabel')).toBeVisible()
    const userName_field = page.locator('#loginusername')
    const password_field = page.locator('#loginpassword')
    const lgn_btn =  page.getByRole('button',{name:'Log in'})
    const lgo_btn = page.locator('#logout2')
    const lgin_userName = page.locator('#nameofuser')
    await userName_field.fill('pavanol')
    await password_field.fill('test@123') 
    await lgn_btn.click()
    await page.waitForURL('https://www.demoblaze.com/index.html')
    await expect(lgo_btn).toBeVisible()
    await expect(lgin_userName).toContainText('pavanol')
    await context.close()//If we close the context then only the video will be recorded
})