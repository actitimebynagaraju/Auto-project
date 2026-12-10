import {test,expect} from "@playwright/test"
import * as XLSX from 'xlsx'
import fs from 'fs'
//Loaded XLSX file
//file->worbook->sheets->rows and columns
const excel_path = "cookies_data/xlsxdatadriven.xlsx"
const workbook = XLSX.readFile(excel_path)
const sheetName = workbook.SheetNames[0]
const worksheet = workbook.Sheets[sheetName]
const credentials:any = XLSX.utils.sheet_to_json(worksheet)
test.describe("Validation of login status using invalid and Valid credentials", async()=>{
    for(const {email,password,validity} of credentials){
    test(`Checking Validation with ${validity} and ${email}`, async({page})=>{
            await page.goto("https://demowebshop.tricentis.com/login")
            await expect(page).toHaveURL("https://demowebshop.tricentis.com/login")
           // await expect(page).toHaveURL("https://demowebshop.tricentis.com/login")
           await page.locator('input#Email').fill(email)
            await page.locator('input#Password').fill(password)
            await page.locator('input[value="Log in"]').click()
            if(validity.toLowerCase()==="valid"){
            await expect(page.locator("a[href='/logout']")).toBeVisible({timeout:5000})
            }
            else{
                await expect(page.locator("div.validation-summary-errors")).toBeVisible({timeout:5000})
                await expect(page).toHaveURL("https://demowebshop.tricentis.com/login")
            }         
    })

}

})