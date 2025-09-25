const{Builder,By,Key,until} = require("selenium-webdriver");
const chrome = require("selenium-webdriver/chrome");    
const path = require("path");
const BASE_URL="https://www.w3schools.com/";
const DRIVER_PATH="C:\\webdriver\\bin\\chromedriver.exe";
const EXPECTED_URL="https://www.w3schools.com/spaces/index.php/";
const EXPECTED_URL_AFTER_CLICK_STARTED_FOR_FREE_BTN="https://profile.w3schools.com/signup?redirect_url=https%3A%2F%2Fspaces.w3schools.com%2F&origin=https%3A%2F%2Fwww.w3schools.com%2Fspaces%2Findex.php";
const Term_of_Service_URL="https://www.w3schools.com/about/about_copyright.asp";
const Privacy_Policy_URL="https://www.w3schools.com/about/about_privacy.asp";

async function buildDriver() {
    let service = new chrome.ServiceBuilder(DRIVER_PATH);
    let driver = await new Builder()
        .forBrowser("chrome")
        .setChromeService(service)
        .build();
    return driver;
}   
async function navigateToSpacesPage(driver) {
    let spacesBtn = await driver.findElement(By.xpath("//a[contains(text(),'Spaces')]"));
    let isDisplayed = await spacesBtn.isDisplayed();
    console.log("Spaces button is displayed:", isDisplayed);
    await spacesBtn.click();
    console.log("Clicked on Spaces button");
    await driver.sleep(2000);
    const currentUrl = await driver.getCurrentUrl();
    console.log("Current URL after click:", currentUrl);
}
async function verifyNavigationToSpacesPage(driver) {
    let currentUrl = await driver.getCurrentUrl();
    console.log("Current URL:", currentUrl);
    return currentUrl === EXPECTED_URL;
}

async function StartedForFreeBtn(driver) {
    let btnStartedForFree = await driver.findElement(By.xpath("//a[contains(@class,'spaces-button') and normalize-space()='Get Started for Free']"));
    await btnStartedForFree.click();
    console.log("Clicked on Started For Free button");
    await driver.sleep(2000);
}
async function verifyNavigationAfterClickStartedForFreeBtn(driver) {
    let currentUrl = await driver.getCurrentUrl();
    console.log("Current URL after clicking Started For Free button:", currentUrl);
    return currentUrl === EXPECTED_URL_AFTER_CLICK_STARTED_FOR_FREE_BTN;
}

async function FillTheFormCreateAnAccount(driver) {
    let emailInput = await driver.wait(
    until.elementLocated(By.xpath("//input[@placeholder='email']")),
    5000
);
    await emailInput.sendKeys("testuser@example.com");
    console.log("Entered Email");
    await driver.sleep(2000);
    let passwordInput = await driver.wait(
    until.elementLocated(By.xpath("//input[@placeholder='password']")),
    5000
);
    await passwordInput.sendKeys("TestPassword123");
    console.log("Entered Password");
    await driver.sleep(2000);

    let firstNameInput = await driver.findElement(By.xpath("//input[@placeholder='first name']"));
    await firstNameInput.sendKeys("Minh");
    console.log("Entered First Name");
  
    await driver.sleep(2000);
    let lastNameInput = await driver.findElement(By.xpath("//input[@placeholder='last name']"));
    await lastNameInput.sendKeys("Nhat");
    console.log("Entered Last Name");
    await driver.sleep(2000);
}
async function ClickBtnCreateAccountAfterFillingForm(driver) {
    let createAccountBtn = await driver.wait(
    until.elementLocated(By.xpath("//button[normalize-space()='Create account']")),
    5000
);
    await createAccountBtn.click();
    console.log("Clicked on Create Account button");
    await driver.sleep(2000);
}   
async function CheckTheResultAFterClickBtnCreateAccountAfterFillingForm(driver) {
    let errorText= driver.findElement(By.xpath("//div[@class='SignUpForm_error_text__vt1BO']"));
    console.log("Error Text:", await errorText.getText());
}

async function SocialMediaButtons(driver) {
    let googleBtn = await driver.findElement(By.xpath("//div[text()='Google']"));
    await googleBtn.click();
    console.log("Clicked on Google button");
    await driver.sleep(2000);
}


async function Getback(driver) {
    await driver.navigate().back();
    console.log("Navigated back to the previous page");
    await driver.sleep(2000);
}

async function ClickTermOfServiceLink(driver) {
    await driver.wait(until.elementLocated(By.linkText("Terms of Service")), 10000);
    await driver.findElement(By.linkText("Terms of Service")).click();
    let handles=await driver.getAllWindowHandles();
    await driver.switchTo().window(handles[1]);
    let currentUrl = await driver.getCurrentUrl();
    console.log("Current URL after clicking Terms of Service link:", currentUrl);
    return currentUrl === Term_of_Service_URL;
}

async function ClickPrivacyPolicyLink(driver) {
    await driver.wait(until.elementLocated(By.linkText("Privacy Policy")), 10000);
    await driver.findElement(By.linkText("Privacy Policy")).click();
    let handles=await driver.getAllWindowHandles();
      await driver.switchTo().window(handles[handles.length - 1]);
    let currentUrl = await driver.getCurrentUrl();
    console.log("Current URL after clicking Privacy Policy link:", currentUrl);
    return currentUrl === Privacy_Policy_URL;
}

async function runTest() {
    let driver = await buildDriver();
    try{
        await driver.get(BASE_URL);
        await navigateToSpacesPage(driver);
        await verifyNavigationToSpacesPage(driver);
        await StartedForFreeBtn(driver);
        await verifyNavigationAfterClickStartedForFreeBtn(driver);
        await FillTheFormCreateAnAccount(driver);
        await ClickBtnCreateAccountAfterFillingForm(driver);
        await CheckTheResultAFterClickBtnCreateAccountAfterFillingForm(driver);
        await SocialMediaButtons(driver);
        await Getback(driver);
        await ClickTermOfServiceLink(driver);
        await Getback(driver);
        await ClickPrivacyPolicyLink(driver);
    }catch(error){
        console.error("Error:",error.message);
    }finally{
        if(driver){
            await driver.quit();
        }
    }
}
runTest();