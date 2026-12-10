import {test,expect} from "@playwright/test"
test.describe("Input Fields Validation",()=>{
    const url = 'https://sdetqa.vercel.app/autoplay'
    test.beforeEach(async({page})=>{
        await page.goto(url)
        await expect(page).toHaveURL(url)
    })
    test.afterEach(async({page})=>{
        await page.close()
    })
test("Launching URL",async ({page})=>{
    await expect(page.getByText('AutoPlay',{exact:true})).toBeVisible()
    const NameField = page.getByLabel('Full name')
    const EmailField = page.getByPlaceholder('john@example.com')
    const phone = page.getByLabel('Phone')
    const Address = page.getByLabel('Address')
   await expect(NameField).toBeVisible()
   await expect(NameField).toBeEnabled()
   await NameField.fill('Something')
   await expect(NameField).toHaveAttribute('maxlength','15')
   await NameField.fill('John Kenedy')
   await expect(NameField).toHaveValue('John Kenedy')
   await EmailField.fill('tester@example.com')
   await expect(EmailField).toHaveValue('tester@example.com')
   await expect(phone).toBeVisible()
   await phone.fill('630454945')
   await expect(phone).toHaveValue('630454945')
   await expect(Address).toBeVisible()
   await Address.fill('Ramnagar Anantapur \n Near Busstand')
   await expect(Address).toHaveValue('Ramnagar Anantapur \n Near Busstand')
})
test('Radio button validation' , async({page})=>{
    const male = page.getByLabel('Male',{exact:true})
    const female = page.getByLabel('Female',{exact:true})
    await male.check()
    await expect(male).toBeChecked()
    await expect(female).not.toBeChecked()
})
test('Checkboxes Validation', async({page})=>{
    const days = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun']
    const loca = days.map((day)=>{
        return page.getByLabel(day)
    })
   for(const x of loca){
      await x.check()
   }   
 const spec = ['Fri','Sat','Sun']
 for(const day of spec){
    const dy= page.getByLabel(day)
       await dy.uncheck()
       await expect(dy).not.toBeChecked()
 }
 await page.waitForTimeout(3000)
    for(const x of days){
        const da = page.getByLabel(x)
        if(await da.isChecked()){
              await da.uncheck()
              await expect(da).not.toBeChecked()
        }
        else{
            await da.check()
            await expect(da).toBeChecked()
        }
    }
    const ind =[1,2,3]
 for(const x of ind ){
    await loca[x].check();
    await expect(loca[x]).toBeChecked()
 }
 await page.waitForTimeout(3000)

})
test("Validating Submit button",async ({page})=>{
   const submit= page.getByRole('button',{name:'Submit'}).first()
   await expect(submit).toBeVisible()
   await expect(submit).toBeEnabled()
   await submit.click()
   await expect(submit).toBeEnabled()

})
test("Validation of submit button and error",async ({page})=>{
   await page.getByLabel('Full name').fill('')
   await page.getByPlaceholder('john@example.com').fill('')
   await page.getByLabel('Phone').fill('')
   await page.getByLabel('Address').fill('')
   const submit= page.getByRole('button',{name:'Submit'}).first()
   await(submit).click()
  const errorMessage =  page.locator('.error-message')
  console.log(await errorMessage.textContent())
  await expect(errorMessage).toContainText('Please fix the following:')
})
test("Validation of error message",async ({page})=>{
    await page.getByPlaceholder('john@example.com').fill('abc.com')
    const errorMessage =  page.locator('.error-message')
    const submit= page.getByRole('button',{name:'Submit'}).first()
    await(submit).click()
    console.log(await errorMessage.textContent())
    await expect(errorMessage).toContainText('Please enter a valid email address.')
})
test("Enter More than 15 characters in the Full Name field",async ({page})=>{
   const fullName_MaxLength = page.getByLabel('Full name')
   await fullName_MaxLength.fill('ABCDEFGHIJKLMNOPQRSTUVWXYZ')
   await expect(fullName_MaxLength).toHaveValue('ABCDEFGHIJKLMNO')
})
test("Validation of Dropdown list",async ({page})=>{
    const drpdwn = page.locator('#country')
    await expect(drpdwn).toHaveValue('india')
    await drpdwn.selectOption({label:'USA'})
    await expect(drpdwn).toHaveValue('usa')
    await drpdwn.selectOption({index:0})
    await expect(drpdwn).toHaveValue('india')
    await drpdwn.selectOption({value:'germany'})
    await expect(drpdwn).toHaveValue('germany')
    await drpdwn.selectOption({label:'India',value:'india'})
    await drpdwn.selectOption({label:'France',value:'france'})
   const options= page.locator('#country option')
   await expect(options).toHaveCount(5)
   const optionsList = await options.allTextContents()
   console.log(optionsList)
  expect(optionsList).toContain('Germany')

    
})
test("Validation of sorting in the dropdown list", async ({page})=>{
    const colors_dropdown = page.locator('#colors option')//4 colors are there
    const options_list = await colors_dropdown.allTextContents()
    const original_list = options_list
    console.log(original_list)
    console.log(options_list)
    const sorted_list =[...options_list].sort()
    console.log(original_list)
    console.log(sorted_list)
})
})

