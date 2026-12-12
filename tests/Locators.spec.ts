import {test,expect, Locator} from '@playwright/test'

test("Verify Locator",async({page})=>{

await page.goto("https://www.pvrcinemas.com/");

const image:Locator = page.getByAltText("PVR Logo");
await expect(image).toBeVisible();

await expect(page.getByText("Trailers")).toBeVisible;

await page.getByPlaceholder("Search...").fill("Ramayana");


})

test("Verify Locator2",async({page})=>{

    await page.goto("https://leafground.com/input.xhtml");
    await page.getByLabel("Username").fill("Deepa");
    await page.getByRole('textbox',{name:'j_idt88:name'}).fill("Deepa")

})