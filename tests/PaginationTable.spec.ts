import {test, expect} from "@playwright/test"
import fs from 'fs'//Importing fs from fs module(Node.js inbuilt module )

test.describe("Pagination Table Validation ", ()=>{
    test.beforeEach("Launching URL", async ({page})=>{
        await page.goto('https://datatables.net/examples/core/basic_init/zero_configuration.html')
        await expect(page).toHaveURL('https://datatables.net/examples/core/basic_init/zero_configuration.html')
    })
    test.afterEach("Closingthewebsite",async({page})=>{
        await page.close()
    })
   test("Validation on Pagination table", async ({page})=>{
        const rows_locators = page.locator('#example_wrapper table tbody tr')
        const rows_lct = await rows_locators.all()
        await rows_locators.first().waitFor({state:'visible'})
        let table_data = ''
        for(const x of rows_lct){
            table_data += await x.locator('td').allTextContents()+'\n'
        }
        console.log(table_data)
        if(fs.existsSync('./tests/paginationTable.txt')){
            fs.unlinkSync('./tests/paginationTable.txt')
        }
        fs.appendFileSync('./tests/paginationTable.txt',table_data)
        fs.appendFileSync('./tests/paginationTable.txt',"Hello World")
   })
})