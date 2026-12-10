import {test,expect} from "@playwright/test"
test("Iframes Concept ", async ({page})=>{
    await page.goto("https://ui.vision/demo/webtest/frames/")
   const frame_count = await  page.locator('frame').count()
    expect(frame_count).toBe(5)
    const frames = await page.frames().length
    console.log(frames)
    const frame1= page.frameLocator('frame[src ="frame_1.html"]')
    await frame1.locator('input[name="mytext1"]').fill("Welcome")
    await page.waitForTimeout(4000)
    
})
test("InnerFrame",async ({page})=>{
    const iframe3= page.frameLocator()
})