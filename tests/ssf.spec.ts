import {chromium} from "playwright"
import fs from 'fs'
async function gettingSessionStorage(){
    console.log("test started")
   let browser = await chromium.launch({headless:false})
    let context = await browser.newContext()
    let page = await context.newPage()
    await page.goto("https://sdetqa.vercel.app/login_app")
   await page.getByLabel(' Username').fill("admin")
    await page.getByLabel(' Password').fill("admin123")
    await page.getByRole('button',{name:'⏳ Session'}).click()
     await page.getByRole('button',{name:'Login'}).click()
     const Sess_data = await page.evaluate(()=>{
        return sessionStorage
     })
     fs.writeFileSync("./cookies_data/ssdata.json",JSON.stringify(Sess_data))
}
gettingSessionStorage()