import{test,expect,chromium} from "@playwright/test"
import fs from 'fs'
test.describe("Cookie Authentication", ()=>{
    test.describe.configure({mode:"serial"})
    test("Cookies Storage", async ({browser})=>{
    const context = await browser.newContext()
    const page = await context.newPage()
    await page.goto("https://sdetqa.vercel.app/login_app")
    const user_name =  await page.getByLabel(' Username').fill("admin")
    const password = await page.getByLabel(' Password').fill("admin123")
    await page.getByRole('radio',{name:'🍪 Cookie'}).click()
    await page.getByRole('button',{name:'Login'}).click()
    await page.waitForURL('https://sdetqa.vercel.app/login_app')
    await page.getByText('Dashboard',{exact:true}).isVisible()  
    const cookies = await context.cookies()
    const cookies_inTextFormat = JSON.stringify(cookies,null,2)
    const file_path = "./cookies_data/cookiesInfo.json"
    if(fs.existsSync(file_path)){
        fs.unlinkSync(file_path)
    }
    fs.writeFileSync(file_path,cookies_inTextFormat)
})
test("adding Cookies", async ()=>{
    const browser = await chromium.launch()
    const context = await browser.newContext()
    const page = await context.newPage()
    const read_Cookies = JSON.parse(fs.readFileSync("./cookies_data/cookiesInfo.json",'utf-8'))
    await context.addCookies(read_Cookies)
    await page.goto('https://sdetqa.vercel.app/login_app')
    await page.getByText('Dashboard',{exact:true}).isVisible() 
    await page.waitForTimeout(5000)   
})

})
