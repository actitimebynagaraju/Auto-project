import {test,expect} from "@playwright/test"

test.beforeEach("before Each Test", async({page})=>{
    await page.goto('https://sdetqa.vercel.app/autoplay')
})
test.afterEach("After Each Test", async ({page})=>{
    await page.close()
})
test("text change",async({page})=>{
    const original_button = page.locator('#toggleBtn')
    const original_button_text = await original_button.innerText()
    console.log(original_button_text)
    await original_button.click()
    const latest_button_text = await original_button.innerText()
    console.log(latest_button_text)
})
test("Right click", async ({page})=>{
    await page.locator('button',{hasText:'Right Click Me'}).click({button:'right'})
    const original_element = page.locator('#customContextMenu button')
    const original_elements_text:string[] = await original_element.allInnerTexts()
    console.log(original_elements_text)
    expect(original_elements_text).toEqual(['Edit','Cut','Copy','Paste','Delete','Quit'])
    page.once('dialog', (dialog)=>{
         dialog.accept()
        expect(dialog.message()).toContain('Quit');
        console.log(dialog.message())
        console.log(dialog.type()) 
    })
    const el =  page.locator('button',{hasText:'Quit'})
    await expect(el).toBeVisible()
    await el.click()
})
test("Mouse hover", async ({page})=>{
    const mhe = page.locator('span:has-text("Hover me")')
     expect(await mhe.getAttribute('title')).toBe('This is a tooltip')
    })
test("double click", async ({page})=>{
    const dblelement = page.locator('button',{hasText:'Double click'})
    page.on('dialog', async(dialog)=>{
        await dialog.accept()
        console.log(dialog.message())
        console.log(dialog.type())
    })
    await dblelement.dblclick()
    })
    test("Again Doubleclick", async ({page})=>{
        const field_one = page.locator('#field1')
        const field_two = page.locator('#field2')
        const copyText_button = page.getByRole('button',{name:'Copy Text'})
        await field_one.fill("welcome")
        await copyText_button.dblclick()
        await expect(field_two).toHaveValue("welcome")
    })
    test("Drag and Drop", async({page})=>{
        const source_item = page.getByText('Drag me')
        const target_item = page.getByText('Drop zone')
        page.on('dialog',async(dialog)=>{
               console.log(dialog.message())
               console.log(dialog.type())
               dialog.accept()    
        })
        await source_item.dragTo(target_item)
    })
    test("Working on Slider", async({page})=>{
        const Slider =await  page.locator('#priceSlider').focus()
        await page.keyboard.press('Home')
        for(let i=0;i<50;i++)
        await page.keyboard.press('ArrowRight')
     expect(await page.locator("#sliderVal").innerText()).toBe('50')
    })
    