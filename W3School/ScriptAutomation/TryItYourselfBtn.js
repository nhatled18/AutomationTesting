const { Builder, By, until } = require("selenium-webdriver");
const chrome = require("selenium-webdriver/chrome");

const DRIVER_PATH = "C:\\webdriver\\bin\\chromedriver.exe";
const BASE_URL = "https://www.w3schools.com/";
const Expected_URL_AFTER_CLICK = "https://www.w3schools.com/html/tryit.asp?filename=tryhtml_default_default";

const TryItYourselfButtonLocator = By.xpath("//a[@class='w3-button ga-fp tryit-button' and text()='Try it Yourself']");

async function buildDriver() {
    let service = new chrome.ServiceBuilder(DRIVER_PATH);
    let driver;
    driver = await new Builder()
        .forBrowser("chrome")
        .setChromeService(service)
        .build();
    return driver;
}

async function openHomePage(driver) {
    await driver.get(BASE_URL);
    console.log("Opened home page:", BASE_URL);
}

async function clickTryItYourselfButton(driver) {
    let TryItYourselfButton = await driver.findElement(TryItYourselfButtonLocator);
    await driver.executeScript("arguments[0].scrollIntoView(true); window.scrollBy(0, -100);", TryItYourselfButton);
    await driver.wait(until.elementIsVisible(TryItYourselfButton), 5000);
    await TryItYourselfButton.click();
    console.log("Clicked 'Try it Yourself' button");

    // Chờ mở tab mới
async function SwitchToNewTabs(driver) {
    await driver.sleep(2000);
    let windows = await driver.getAllWindowHandles();
    if (windows.length > 1) {
        await driver.switchTo().window(windows[1]);
        console.log("Switched to new tab");
    }
}
    await SwitchToNewTabs(driver);
}

async function verifyTryItYourselfPage(driver) {
    let currentUrl = await driver.getCurrentUrl();
    if (currentUrl === Expected_URL_AFTER_CLICK) {
        console.log("Navigated to Try It Yourself page:", currentUrl);
    } else {
        console.error("Expected:", Expected_URL_AFTER_CLICK, "but got:", currentUrl);
    }
}

async function runTest() {
    let driver;
    try {
        driver = await buildDriver();
        await openHomePage(driver);
        await clickTryItYourselfButton(driver);
        await verifyTryItYourselfPage(driver);
    } catch (error) {
        console.error("Error:", error.message);
    } finally {
        if (driver) {
            await driver.quit();
        }
    }
}

runTest();