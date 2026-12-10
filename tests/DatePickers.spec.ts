import {test,expect} from "@playwright/test"

test("Working with calenders", async ({page})=>{
    await page.goto('https://sdetqa.vercel.app/autoplay')
    const target_Year = 2027
    const target_Month = 'January'
    const target_date = 20
    let calender_title =''
    do{

    }while(calender_title==='20')
})