import {test,expect,devices} from "@playwright/test"

test("Emulation 1 Iphone15", async({browser})=>{
    const browser1 = await browser.newContext({
        ignoreHTTPSErrors:true,
        //viewport:{width:1300,height:1100} 
       permissions:[
         'notifications',
         'geolocation',
         'microphone'    
        ]}
        
    )

    const page1 = await browser1.newPage()
    page1.setViewportSize({width:1200,height:300})
    await page1.goto('https://expired.badssl.com/')
    page1.waitForTimeout(5000)
})
//{
//name:'iPhone 15',
//use:{...devices['iPhone 15']}
//}