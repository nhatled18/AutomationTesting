
// script này khoan đụng vì nó đang sai vcl =))) sorry mng

const{Builder,By,Key,until} = require("selenium-webdriver");
const chrome = require("selenium-webdriver/chrome");
const DRIVER_PATH = "C:\\webdriver\\bin\\chromedriver.exe";
const BASE_URL = "https://www.w3schools.com/";
const ForTeacher_url="https://www.w3schools.com/academy/index.php"

async function buildDriver() {
    let service = new chrome.ServiceBuilder(DRIVER_PATH);
    let driver = await new Builder()
        .forBrowser("chrome")
        .setChromeService(service)
        .build();
    return driver;
}
async function CheckTheUrl(driver) {
    await driver.sleep(2000);
    let ForTeacherButton = await driver.findElement(By.xpath('//a[@class="user-anonymous tnb-for-teachers tnb-right-side-btn w3-bar-item w3-button w3-right w3-white ga-top ga-top-teachers"]'));
    let isDisplayed = await ForTeacherButton.isDisplayed();
    console.log("For Teachers is dislayed", isDisplayed)
    await ForTeacherButton.click();
    let currentUrl = await driver.getCurrentUrl();
    if(currentUrl === ForTeacher_url){
    console.log("the current URL is", currentUrl);
    console.log("Clicked succesfully");
    }else{
        console.log("not clicked succesfully");
    }
}

async function runTest() {
    let driver = await buildDriver();
    try {
        await driver.get(BASE_URL)
        await CheckTheUrl(driver);

    } catch (error) {
        console.error("Error:", error.message);
    } finally {
        if (driver) {
            await driver.quit();
        }
    }
}
runTest();