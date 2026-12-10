import {test,expect} from "@playwright/test"
test("SVG elements", async ({page})=>{
    await page.goto("https://sdetqa.vercel.app/autoplay")
    const circle = page.locator('svg circle')
    await circle.click()
    const bars = page.locator('svg').nth(1).locator('rect')
    const labels = page.locator('svg').nth(1).locator('text')
    const bars_count = await bars.count()
    const labels_count = await labels.count()
     expect(bars_count).toBe(5)
     expect(labels_count).toBe(5)
     for(let i=0;i<bars_count;i++){
        let label = (await labels.nth(i).innerText())
        let height = await bars.nth(i).getAttribute('height')
        console.log(`${label}  :  ${height}`)
     }
     let maximum_height =0;
     for(let i=0;i<bars_count;i++){
        let height = Number(await labels.nth(i).getAttribute('height'))
        if(maximum_height<height){
            maximum_height=height;
        }
     }
    
})