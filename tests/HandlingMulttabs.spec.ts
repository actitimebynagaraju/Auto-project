import {test,expect, chromium} from "@playwright/test"
import fs from 'fs'
test("hardcoding credentials directly in the context", async ({browser})=>{
    const context1 = await browser.newContext(
        {httpCredentials:{
        username:'admin',
        password:'admin'
    }})
    /* await page.goto("https://admin:admin@the-internet.herokuapp.com/basic_auth")
    await page.waitForTimeout(5000) */
   const page1= await context1.newPage();
   await page1.goto('https://admin:admin@the-internet.herokuapp.com/basic_auth')
})
test.only('Moving to New tab', async()=>{
    const browser = await chromium.launch()
    const context = await browser.newContext()
    const page = await context.newPage()
    await page.goto('https://sdetqa.vercel.app/autoplay')
    const [NewTab] = await Promise.all(
    [ context.waitForEvent('page'),
      page.getByRole('button',{name:'New Tab'}).click()
    ]
    )
    console.log(await NewTab.title())
})
test("Uploading Single file", async()=>{
    const browser = await chromium.launch();
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto('https://sdetqa.vercel.app/autoplay')
    const ChoosingFile = page.locator('#singleFileInput')
    await ChoosingFile.setInputFiles("tests/Naga/Steps.txt")
    const UploadFileButton = page.getByRole('button', { name: 'Upload Single File' })
    await UploadFileButton.click()
    await expect(page.locator('#singleFileStatus')).toContainText('Single file selected: Steps.txt,')
    
})
test("Download File", async({page})=>{
    await page.goto('https://sdetqa.vercel.app/autoplay')
    const [download] = await Promise.all(
        [
            page.context().waitForEvent('download'),
            page.getByRole('button',{name:'Download File'}).click()
        ]
    )
    const FileName = download.suggestedFilename()
    console.log(FileName)
    const downloadPath = `tests/Naga/${FileName}`
    await download.saveAs(downloadPath)
    /* if(fs.existsSync(downloadPath))
    {
        fs.unlinkSync(downloadPath)
    } */
     
       // fs.appendSync(downloadPath)
    
 
})