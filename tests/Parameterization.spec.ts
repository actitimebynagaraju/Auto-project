import {test,expect} from "@playwright/test"

/* for(const device of devices){
    test(`Validation of Device ${device}`, async ({page})=>{
         await page.goto("https://demowebshop.tricentis.com/")
         await page.locator('#small-searchterms').fill(device)
         await page.locator('input[type="submit"]').click()
         await expect.soft(page.locator('h2>a')).toContainText(device,{ignoreCase:true})
    })
} */
/* devices.forEach((device)=>{
    test(`Validation of Device ${device}`, async ({page})=>{
         await page.goto("https://demowebshop.tricentis.com/")
         await page.locator('#small-searchterms').fill(device)
         await page.locator('input[type="submit"]').click()
         await expect.soft(page.locator('h2>a')).toContainText(device,{ignoreCase:true})
    })
}) */
/* test.describe("Validation on devices",async()=>{
    const devices:string[] = ["Laptop","smartphone","monitor"]
    devices.forEach((device)=>{
    test(`Validation of Device ${device}`, async ({page})=>{
         await page.goto("https://demowebshop.tricentis.com/")
         await page.locator('#small-searchterms').fill(device)
         await page.locator('input[type="submit"]').click()
         await expect.soft(page.locator('h2>a')).toContainText(device,{ignoreCase:true})
    })
})
}) */
const credentials:string[][] = [["laura.taylor1234@example.com","test123","valid"],["example@ex.com","abc@1234","invalid"],["","","invalid"]]
test.describe("Validation of login status using invalid and Valid credentials", async()=>{
    for(const [email,password,validity] of credentials){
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