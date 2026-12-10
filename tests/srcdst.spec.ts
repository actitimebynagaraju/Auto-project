import {test,expect,Page} from "@playwright/test"
test("Login to the website",async ({page})=>{
    //Launch the URL
    await page.goto("https://www.booking.com/")
    //dismiss the popup
    await page.locator('button[aria-label="Dismiss sign-in info."]').click()
    //select the combobox
    await page.getByPlaceholder('Where are you going?').fill('Chennai')
    //select the destination area as chennai
    await  page.locator('div').filter({hasText:'Chennai'}).first().click()
    //select the start date
    const checkIn = {month:'December',day:'23',year:'2026'}
    await selectDate(page,checkIn.month,checkIn.day,checkIn.year);
    const checkOut = {month:'January',day:'1', year:'2027'};
    //await selectDate(page,checkOut.month,checkOut.day,checkOut.year);
    const dateInnputField = await page.getByTestId('searchbox-dates-container').innerText()
    console.log(dateInnputField)
    async function selectDate(page:Page,month:string,day:string,year:string){
        const nextButton = page.getByRole('button',{name:'Next month'});
       let targetDate = `${month} ${day}, ${year}`;
       await page.getByTestId('searchbox-dates-container').click()
        for(let attempt=1;attempt<=12;attempt++){
             const selectDate = page.locator(`[aria-label*="${targetDate}"]`).first()
             if(await selectDate.isVisible()){
             await selectDate.click()
               return ;
             }
             if(await nextButton.isVisible()) {
               await nextButton.click()
               continue;
             }
        }  
    }
})
