import {test,expect, chromium} from "@playwright/test"

test("Launching URL", async ()=>{
     const browser = await chromium.launch();
     const context1 = await browser.newContext();
     const context2 = await browser.newContext()
     const page1 = await context1.newPage()
     const page2 = await context2.newPage()
})
test("Using Ready made Context", async ({context})=>{
     const page1 = await context.newPage()
     await page1.goto("https://www.google.com/")
     const page2 = await context.newPage()
     await page2.goto("https://www.amazon.in/")
})