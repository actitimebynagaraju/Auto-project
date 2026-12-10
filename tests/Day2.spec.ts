import{test,expect} from '@playwright/test'

test('LocatorsTest',async({page})=>{
    await page.goto('https://sdetqa.vercel.app/pw-locators-demo-app')
    await expect(page).toHaveURL('https://sdetqa.vercel.app/pw-locators-demo-app')
    const signInbutton = page.getByRole('button',{name:'Sign In'})
    const roleLink = page.getByRole('link',{name:'Projects'})
    await roleLink.click()
})
test('LocatorsTest1',async({page})=>{
    await page.goto('https://sdetqa.vercel.app/pw-locators-demo-app')
    await expect(page).toHaveURL('https://sdetqa.vercel.app/pw-locators-demo-app')
    const Heading = page.getByRole('heading',{name:'Master Locator Strategies'})
   await expect(Heading).toBeVisible()
})
test('LocatorsTest2',async({page})=>{
    await page.goto('https://sdetqa.vercel.app/pw-locators-demo-app')
    await expect(page).toHaveURL('https://sdetqa.vercel.app/pw-locators-demo-app')
    const Heading = page.getByRole('radio',{name:' Free Plan'})
   await expect(Heading).toBeVisible()
   await Heading.click()
})
test('LocatorsTest3',async({page})=>{
    await page.goto('https://sdetqa.vercel.app/pw-locators-demo-app')
    await expect(page).toHaveURL('https://sdetqa.vercel.app/pw-locators-demo-app')
    const Heading = page.getByRole('button',{name:'Run'}).first()

   await expect(Heading).toBeVisible()
   await Heading.click()
})