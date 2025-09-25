const { Builder, By, Key, until } = require("selenium-webdriver");
const chrome = require("selenium-webdriver/chrome");
const DRIVER_PATH = "C:\\webdriver\\bin\\chromedriver.exe";
const BASE_URL = "https://www.w3schools.com/";

async function buildDriver() {
    let service = new chrome.ServiceBuilder(DRIVER_PATH);
    let driver = await new Builder()
        .forBrowser("chrome")
        .setChromeService(service)
        .build();
    return driver;
}

async function clickSignInButton(driver) {
    let loginBtn = await driver.wait(
        until.elementLocated(By.id("tnb-login-btn")),
        10000
    );
    await driver.wait(until.elementIsVisible(loginBtn), 5000);
    await driver.wait(until.elementIsEnabled(loginBtn), 5000);
    await loginBtn.click();
    console.log("Clicked on Sign In button");
    await driver.sleep(2000);
}

async function socialMediaButtons(driver) {
    // Click Google
    let googleBtn = await driver.wait(
        until.elementLocated(By.xpath("//button[contains(@class,'social-button google')]")),
        10000
    );
    await googleBtn.click();
    console.log("Clicked Google button");
    await driver.sleep(2000);
}





async function windowsAppearancesAfterClickedGoogleButtons(driver) {
    let windows = await driver.getAllWindowHandles();
    if (windows.length > 1) {
        await driver.switchTo().window(windows[1]);
        console.log("Switched to Google sign-in window");
    } else {
        console.log("No new window opened");
    }
}

async function runTest() {
    let driver;
    try {
        driver = await buildDriver();
        await driver.get(BASE_URL);
        await clickSignInButton(driver);
        await socialMediaButtons(driver);
        await windowsAppearancesAfterClickedGoogleButtons(driver);
        await driver.manage().window().maximize();
    } catch (error) {
        console.error("Error:", error);
    } finally {
        if (driver) {
            await driver.quit();
        }
    }
}
runTest();