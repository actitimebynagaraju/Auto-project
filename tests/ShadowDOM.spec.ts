import {test,expect} from "@playwright/test"

test("Finding Shadow DOM elements", async ({page})=>{
    await page.goto("https://sdetqa.vercel.app/autoplay")
    const shadow_DOM_Element = page.locator('h3',{hasText:' Shadow DOM'})
    await shadow_DOM_Element.scrollIntoViewIfNeeded()
    await expect(shadow_DOM_Element).toBeVisible()
    const shadow_hosts= page.locator("#shadow_host")
    await expect(shadow_hosts).toBeVisible()
     await expect(shadow_hosts.getByText('Mobiles')).toBeVisible()
     await expect(shadow_hosts.getByText('Laptops')).toBeVisible()
     const text_InputField=shadow_hosts.locator('input[type="text"]')
     const checkbox = shadow_hosts.locator('input[type="checkbox"]')
     const file_upload = shadow_hosts.locator("input[type='file']")
     await text_InputField.fill("Welcome")
     await checkbox.check()
     file_upload.setInputFiles('./tests/Naga/Steps.txt')
     const youTube = page.getByRole('link',{name:'Youtube'})
     await expect(youTube).toHaveAttribute('href','https://www.youtube.com/@sdetpavan/videos')
     
})