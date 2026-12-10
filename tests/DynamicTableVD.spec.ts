import {test,expect} from '@playwright/test'

test.describe("Validation of dynamic web table",()=>{
       test.beforeEach("Launching website",async ({page})=>{
           await page.goto('https://sdetqa.vercel.app/autoplay')
           await expect(page).toHaveURL('https://sdetqa.vercel.app/autoplay')
       })
       test.afterEach("Closing website", async({page})=>{
           await page.close()
       })
      
       test("Validation of Dynamic web table", async ({page})=>{
         let chromeValue;
         const webTable_rows= await  page.locator('#taskTable tbody tr').all()
         for(const x of webTable_rows){
             const row= await x.locator('td').nth(0).innerText()
             if(row==='Chrome'){
               chromeValue= await x.locator('td',{hasText:'%'}).innerText()
             }
         }  
         const cpuLoadPercentage = await page.locator("strong[class='chrome-cpu']").innerText()
         expect(chromeValue).toBe(cpuLoadPercentage)
       })
       
})
