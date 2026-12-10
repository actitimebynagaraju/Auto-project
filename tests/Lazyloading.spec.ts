import {test,expect} from "@playwright/test"
test.beforeEach("Launching URL",async({page})=>{
    // await page.goto('https://www.booksbykilo.in/new-books')
    await page.goto("https://sdetqa.vercel.app/autoplay")
})
test.afterEach("Closing URL", async({page})=>{
    await page.close()
})
/* test("Books lazy scrolling", async ({page})=>{
    const images_names:string[] = [];
    test.setTimeout(60000)
   let previous_height =0;
 while(true){
     await page.evaluate(()=>window.scrollTo(0,document.body.scrollHeight))
     await page.waitForTimeout(400)
     images_names.push()
    const current_position = await page.evaluate(()=>{
        return document.body.scrollHeight;
    })
   console.log(`Previous Height:${previous_height}`)
   console.log(`current Height:${current_position}`)
   if(previous_height===current_position){ break}
   previous_height = current_position;
}
console.log("Reached End of the page")
}) */
test("Infinite scrolling inside the document", async({page})=>{
    const dropdown = page.locator('#scrollable')
    await dropdown.evaluate(async(select:HTMLSelectElement)=>{
        while(true){
            const itemFound = Array.from(select.options).some((option)=>option.text==="Item 50")
            if(itemFound){
                break;
            }
            select.scrollTop=select.scrollHeight
            await new Promise((resolve) => { setTimeout(resolve,200)
                
            })
        }

    })
})