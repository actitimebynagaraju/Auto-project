import {test,expect} from '@playwright/test'

test.beforeEach(async ({page})=>{
    await page.goto('https://sdetqa.vercel.app/filters_practice')

})
test.afterEach(async ({page})=>{
   await page.close()

})
test("Verify Add to cart",async({page})=>{
    await expect(page).toHaveURL('https://sdetqa.vercel.app/filters_practice')
    const pr2AddtoCart= page.getByRole('listitem').filter({hasText:'Product 2'}).getByRole('button',{name:'Add to cart'})
    await expect(pr2AddtoCart).toBeVisible()
})
test("Verify Out Of Stock contents",async({page})=>{
    await expect(page).toHaveURL('https://sdetqa.vercel.app/filters_practice')
    const outOfStock =page.locator(".card").nth(1).getByRole('listitem').filter({hasNotText:'Out of stock'})
    expect(outOfStock).toHaveCount(3)
})
test.only("VerifyInstock using data-testid",async({page})=>{
  const DataTestId = page.locator('[data-testid]')
  await expect(DataTestId).toHaveCount(5)
  console.log(await DataTestId.nth(0).innerText()+" "+ await DataTestId.nth(1).innerText())
})
test.only("Find Good bye from john",async({page})=>{
  const DataTestId = page.getByRole('listitem').filter({hasText:'John'}).getByRole('button',{name:'Say goodbye'})
  await expect(DataTestId).toBeVisible()
  await expect(DataTestId).toHaveText('Say goodbye')
})
//Find Subscribe button using multiple condtions
test("Find Subscribe button using multiple condtions", async ({page})=>{
    const subscribeButton = page.getByRole('button').and(page.getByText('📬 Subscribe',{exact:true}))
    console.log(await subscribeButton.innerText())
})
