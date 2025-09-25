const { Builder, By, Key, until } = require("selenium-webdriver");    
const chrome = require("selenium-webdriver/chrome");

const BASE_URL = "https://www.w3schools.com/";
const DRIVER_PATH = "C:\\webdriver\\bin\\chromedriver.exe";
//const EXPECTED_URL = "https://campus.w3schools.com/collections/course-catalog?_gl=1*14xglgc*_gcl_au*MTUyODkxMDc0OC4xNzU3MzI4MjQ1*_ga*MTIwNDkxMTMzMC4xNzU2OTU1NTM2*_ga_9YNMTB56NB*czE3NTc3NjUzNTkkbzI5JGcxJHQxNzU3Nzc3MTM3JGo1NiRsMCRoMA..";
const AdvertisementAboutGetAllCourses_URL = "https://campus.w3schools.com/products/w3schools-full-access-course";
const CART_URL = "https://campus.w3schools.com/cart";
const coursse_catalog_url= "https://campus.w3schools.com/collections/course-catalog"

async function buildDriver() {
    let service = new chrome.ServiceBuilder(DRIVER_PATH);
    let driver = await new Builder()
        .forBrowser("chrome")
        .setChromeService(service)
        .build();
    return driver;
}

async function navigateToCertificatesPage(driver) {
    let getCertificatesBtn = await driver.findElement(By.xpath("//a[normalize-space()='Get Certified']"));
    let isDisplayed = await getCertificatesBtn.isDisplayed();
    console.log("Get Certificates button is displayed:", isDisplayed);
    await getCertificatesBtn.click();
    console.log("Clicked on Get Certificates button");
    await driver.sleep(2000);
}

async function verifyNavigationToCertificatesPage(driver) {
    console.log("Verifying navigation to Certificates page...");
    const tabs = await driver.getAllWindowHandles();
    await driver.switchTo().window(tabs[tabs.length - 1]);
    await driver.wait(until.urlContains("course-catalog"), 1000);
    let currentUrl = await driver.getCurrentUrl();
    if (currentUrl.includes("course-catalog")) {
        console.log("Navigation successful:", currentUrl);
    } else {
        console.log("Navigation failed:", currentUrl);
    }
}
async function CheckAdvertisementAboutGetAllCourses(driver) {

    const advertisement = await driver.findElement(By.xpath("//*[@id='smartbar-bar-434375']/div[1]"));
    const isVisible = await advertisement.isDisplayed(); 
    console.log("Advertisement visible:", isVisible);
    advertisement.click();
    await driver.sleep(2000);
    let currentUrl = await driver.getCurrentUrl();
    console.log("Current URL after clicking advertisement:", currentUrl);
    if (currentUrl === AdvertisementAboutGetAllCourses_URL) {
        console.log("Navigated to Advertisement About Get All Courses page!");
    } else {
        console.log("Navigation failed!");
    }
}

async function checkTheProductDetails(driver){
    let productDetails = await driver.findElement(By.xpath("//div[@class='product-details']"));
    const isVisible= await productDetails.isDisplayed();
    if(isVisible){
        console.log("Product visible", isVisible)
    }else{
        console.log("product details is not visible")
    }
    let ProductText= await productDetails.getText();
    console.log("Product Detals", ProductText);

}
async function checkQuantityIncrease(driver) {
    // tìm selector
    let checkTheQuantitiesSelector = await driver.findElement(
        By.xpath('//*[@id="product_form_6784721518649"]//quantity-selector')
    );

    const isVisible = await checkTheQuantitiesSelector.isDisplayed();
    if (isVisible) {
        console.log("Quantities Selector visible");
    } else {
        console.log("Quantities selector is not visible");
        return;
    }

    let inputQuantities = await driver.findElement(By.xpath("//input[@name='quantity']"));
    let oldValue = await inputQuantities.getAttribute("value");
    console.log("Old quantity:", oldValue);

    
    let increaseButton = await driver.findElement(By.xpath("//button[@name='plus']"));
    await increaseButton.click();

    
    await driver.wait(async () => {
        let newValue = await inputQuantities.getAttribute("value");
        return newValue !== oldValue;
    }, 5000);

    let newValue = await inputQuantities.getAttribute("value");
    console.log("New quantity:", newValue);

    
    if (parseInt(newValue) === parseInt(oldValue) + 1) {
        console.log(" Quantity increased successfully!");
    } else {
        console.log("Quantity did not increase as expected!");
    }
}

async function AddToCartButtons(driver) {
    let CartButtons= await driver.findElement(By.xpath("//button[@type='submit'][.//span[normalize-space()='Add to Cart']]"));
    await CartButtons.click();
    await driver.sleep(2000);
    let currentUrl= await driver.getCurrentUrl();
    if(currentUrl===CART_URL){
        console.log("Click Cart Buttons succesfully");
    }else{
        console.log("not clicked succesfully")
    }
}
async function CheckButtonCheckout(driver){
    let CheckoutBtn= await driver.findElement(By.xpath("//button[@class='button-primary']"))
    await CheckoutBtn.click();
    await driver.sleep(2000);
    let currentUrl= await driver.getCurrentUrl();
    if(currentUrl.includes("checkouts")){
        console.log("Clicked button checkout  succesfully");
    }else{
        console.log("not clicked succesfully");
    }
}

async function FillTheInformationAfterClickedCheckoutSuccesfully(driver) {
    //contact
    let ContactFill = await driver.findElement(By.xpath('//*[@id="email"]'))
    await ContactFill.click();
    await ContactFill.sendKeys("nhatled18@gmail.com")
    await driver.sleep(2000);
    
    //payment
    const paymentIframe = await driver.findElement(By.xpath("//div[@class='_1u2aa6ml _1u2aa6mn _1u2aa6mq']"));
    await driver.sleep(2000);

    const isDisplayed = await paymentIframe.isDisplayed();
    if (isDisplayed) {
        console.log("payment iframe is visible");
    }
    
    //code mẫu trong iframe, vì iframe không tương tác được nên viết sẵn note, sau này học cách tương tác được thì để 

    // const cardNumberInput=await driver.findElement(By.id("number"));
    // await cardNumberInput.click();
    // await cardNumberInput.sendKeys("4111111111111111");
    // await driver.sleep(2000);

    // const ExpirationDateInput= await driver.findElement(By.id("expiry"));
    // await cardNumberInput.click();
    // await cardNumberInput.sendKeys("07 / 2027");
    // await driver.sleep(2000);

    // const ExpirationDateInput= await driver.findElement(By.id("expiry"));
    // await cardNumberInput.click();
    // await cardNumberInput.sendKeys("07 / 2027");
    // await driver.sleep(2000);
    

    // const SecurityInput= await driver.findElement(By.id("verification_value"));
    // await SecurityInput.click();
    // await SecurityInput.sendKeys("01988847774");
    // await driver.sleep(2000);
}

async function GetbackToTheSecondURL(driver) {
    await driver.get(coursse_catalog_url)
    console.log("Succesfullly getback to the second url")
}

async function CheckSortByDropdownMenu(driver){
    await driver.sleep(2000);
    const SortBy = await driver.findElement(By.id("product_grid_sort"));
    await SortBy.click();
    const options = await SortBy.findElements(By.tagName("option"));
    console.log("Sort menu:");
    for (let opt of options) {
        const text = await opt.getText();
        console.log("-", text);
    }
    const randomIndex = Math.floor(Math.random() * options.length);
    const randomOption = options[randomIndex];

    const text = await randomOption.getText();
    await randomOption.click();

    console.log("Random option succesfully:", text);
}
// async function CheckPrice(driver) {
//     await driver.sleep(2000);
//     const FromPrice = await driver.findElement(By.xpath('//*[@id="filter-Price-0-from"]'))
//     await FromPrice.click();
//     await FromPrice.sendKeys("20");

//     await driver.sleep(2000);
//     const ToPrice = await driver.findElement(By.xpath('//*[@id="filter-Price-0-to"]'));
//     await ToPrice.click();
//     await ToPrice.sendKeys('1000')
//     if (ToPrice<FromPrice){
//         console.log("There are no products matching your search")
//     }else{
//         console.log("search succesfully")
//     }
// }
async function CheckProductType(driver) {
    await driver.sleep(1000);

    // mở dropdown nếu cần (button trigger)
    const ProductTypeBtn = await driver.findElement(By.xpath('//div[@id="shopify-section-template--18574963540025__main"]//button'));
    await ProductTypeBtn.click();

    // lấy các <li> trong <ul>
    const options = await driver.findElements(By.xpath('//ul[contains(@class,"collection-filters__filter-list")]/li'));

    console.log("Product Type:");
    for (let opt of options) {
        const text = await opt.getText();
        console.log("-", text);
    }
}
async function FindTheFormField(driver){
       let FormField = await driver.findElement(
        By.xpath('//*[@id="shopify-section-sections--18574963408953__header"]/header/div[1]/div[1]/div[2]/form')
        );
    const isVisible = await FormField.isDisplayed();
    console.log("FormField visible",isVisible);
    await driver.sleep(2000);
}
async function InputWhatAreYouLookingFor(driver) {
    await FindTheFormField(driver);
    let WhatAreYouLookingForButtons = await driver.findElement(By.css("//input[@placeholder='What are you looking for?']"));
    let isDisplayed = await WhatAreYouLookingForButtons.isDisplayed();
    console.log("Form field is displayed:", isDisplayed);
    WhatAreYouLookingForButtons.click();
    WhatAreYouLookingForButtons.clear();
    await WhatAreYouLookingForButtons.sendKeys("Course");
}



async function runTest() {
    let driver = await buildDriver();
    try {
        await driver.get(BASE_URL);
        await navigateToCertificatesPage(driver);
        await verifyNavigationToCertificatesPage(driver);
        await CheckAdvertisementAboutGetAllCourses(driver);
        await checkTheProductDetails(driver)
        await checkQuantityIncrease(driver)
        await AddToCartButtons(driver)
        await CheckButtonCheckout(driver)
        await FillTheInformationAfterClickedCheckoutSuccesfully(driver);
        await GetbackToTheSecondURL(driver);
        await CheckSortByDropdownMenu(driver);
        // await CheckPrice(driver);
        await CheckProductType(driver);
        await InputWhatAreYouLookingFor(driver);
    } catch (error) {
        console.error("Error:", error.message);
    } finally {
        if (driver) {
            await driver.quit();
        }
    }
}
runTest();