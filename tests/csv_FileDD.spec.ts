import {test,expect} from "@playwright/test"
import fs from 'fs'
import {parse} from "csv-parse/sync"
const csvPath = "cookies_data/datadriven.csv"
const fileContent = fs.readFileSync(csvPath,"utf-8")
const records = parse(fileContent,
    {columns:true,
     skip_empty_lines:true
    }
)
test.describe("Validation of login status using invalid and Valid credentials", ()=>{
    for(const data of records){
    test(`"Login test with Email:"${data.email}" and Password:"${data.password}"`, async({page})=>{
            await page.goto("https://demowebshop.tricentis.com/login")
            await expect(page).toHaveURL("https://demowebshop.tricentis.com/login")
           // await expect(page).toHaveURL("https://demowebshop.tricentis.com/login")
           await page.locator('input#Email').fill(data.email)
            await page.locator('input#Password').fill(data.password)
            await page.locator('input[value="Log in"]').click()
            if(data.validity.toLowerCase()==="valid"){
            await expect(page.locator("a[href='/logout']")).toBeVisible({timeout:5000})
            }
            else{
                await expect(page.locator("div.validation-summary-errors")).toBeVisible({timeout:5000})
                await expect(page).toHaveURL("https://demowebshop.tricentis.com/login")
            }         
    })

}

})