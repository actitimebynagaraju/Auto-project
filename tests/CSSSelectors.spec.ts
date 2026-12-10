import {test,expect} from "@playwright/test"
test.beforeEach(async ({page})=>{
    await page.goto('https://demowebshop.tricentis.com/')
})
test.afterEach(async({page})=>{
    await page.close()
})
test("CSS Selectors Lab",async ({page})=>{
   await expect(page.getByAltText('Tricentis Demo Web Shop')).toBeVisible();

})
test("text with computer word", async ({page})=>{
    await expect(page.locator('.item-box h2>a[href*="computer"]')).toHaveCount(4)
    console.log(await page.locator('.item-box h2>a[href*="computer"]').nth(0).innerText())
})
test("Verify Register link", async ({page})=>{
    await expect(page.locator("a[href='/register']")).toBeVisible()
})
test("Verify Social Media link",async ({page})=>{
    await expect(page.locator("div ul li[class='twitter']")).toBeVisible()
   console.log(await page.locator("div ul li[class='twitter']").innerText())
})
test("Verify last Social Media link",async ({page})=>{
    await expect(page.locator('[class="column follow-us"] li').last()).toBeVisible()
   console.log(await page.locator('[class="column follow-us"] li').last().innerText())
})
test("Verify Logo using Xpath",async ({page})=>{
    await expect(page.locator('//html/body/div[4]/div[1]/div[1]/div[1]/a/img')).toBeVisible()
})
test("Verify Logo using Relative Xpath",async ({page})=>{
    await expect(page.locator('//img[@alt="Tricentis Demo Web Shop"]')).toBeVisible()
})
test.only("Verify computer word using relative path",async ({page})=>{
    const computer = page.locator("//h2/a[contains(@href,'computer')]")
    const countOfComputers = await computer.count();
    console.log(countOfComputers)
     expect(countOfComputers).toBe(4)
     console.log(await computer.allInnerTexts())
     await computer.nth(0).click()
     //starts-with /build
     await page.goBack()
     const computers =  page.locator("//h2/a[starts-with(@href,'/build')]")
    console.log(await computers.count())
    //xpath with text
    const Register = page.locator("//a[text()='Register']")
    console.log(await Register.textContent())
    //Xpath with last()
    const socialMedia = await  page.locator("//div[@class='column follow-us']//li[position()=3]").textContent()
    console.log(socialMedia)
})
