import {test,expect} from '@playwright/test'
/* test.skip("Dialog Event Handler", async ({page})=>{
    await page.goto('https://sdetqa.vercel.app/autoplay')
    page.on('dialog', dialog =>{
        console.log(dialog.message())
        console.log(dialog.type())
        dialog.dismiss()
    })
   await  page.getByRole('button',{name:'Simple'}).click()
    
}) */
 test("Confirm Dialog Event Handler", async ({page})=>{
    await page.goto('https://sdetqa.vercel.app/autoplay')
    page.once('dialog', async (dialog) =>{
        console.log(dialog.type())
        dialog.accept()
    })
    
   await  page.getByRole('button',{name:'Confirm'}).click() 
    await page.waitForTimeout(5000)   
}) 
/* test.skip("Prompt Dialog Event Handler", async ({page})=>{
    await page.goto('https://sdetqa.vercel.app/autoplay')
    page.once('dialog', dialog =>{
        if(dialog.type() === 'prompt'){
            dialog.accept("Hello")
        }
        else if(dialog.type() === 'alert'){
            console.log(dialog.message())
        }
    })
   await  page.getByRole('button',{name:'prompt'}).click()
    
})  */