// const { Builder, By, Key, until } = require("selenium-webdriver");
// const chrome = require("selenium-webdriver/chrome");
// const path = require("path");

// async function scrollAndClick() {
//     let service = new chrome.ServiceBuilder("C:\\webdriver\\bin\\chromedriver.exe");
//     let driver;
//     try {
//         driver = await new Builder()
//             .forBrowser("chrome")
//             .setChromeService(service)
//             .build();

//         await driver.get("https://www.w3schools.com/");

//         let currentUrl = await driver.getCurrentUrl();
//         if (currentUrl === "https://www.w3schools.com/") {
//             console.log("URL is correct!");
//         } else {
//             console.log("URL is incorrect:", currentUrl);
//         }

//         // scroll to learn html and click it
//         let element = await driver.findElement(
//         By.xpath("//a[@class='w3-button ga-fp tut-button']")
//         );
//         await driver.executeScript("arguments[0].scrollIntoView(true); window.scrollBy(0, -100);", element);
//         await driver.sleep(2000);

//         let isInView = await driver.executeScript(
//             "return arguments[0].getBoundingClientRect().top < window.innerHeight && arguments[0].getBoundingClientRect().bottom > 0;",
//             element
//         );

//         if (isInView) {
//             console.log("Element is in view.");
//             await element.click();
//             console.log("Clicked on the element.");
//         } else {
//             console.log("Element is not in view.");
//         }

//         await driver.sleep(3000);

//         let currentUrl1 = await driver.getCurrentUrl();
//         if (currentUrl1 === "https://www.w3schools.com/html/default.asp") {
//             console.log("URL is correct!");
//         } else {
//             console.log("URL is incorrect:", currentUrl1);
//         }

//     } catch (error) {
//         console.error("Error:", error.message);
//     } finally {
//         if (driver) {
//             await driver.quit();
//         }
//     }
// }

// scrollAndClick();
const { Builder, By, until } = require("selenium-webdriver");
const chrome = require("selenium-webdriver/chrome");

// Config
const DRIVER_PATH = "C:\\webdriver\\bin\\chromedriver.exe";
const BASE_URL = "https://www.w3schools.com/";
const EXPECTED_HTML_URL = "https://www.w3schools.com/html/default.asp";

// Locators
const learnHtmlButtonLocator = By.xpath("//a[@class='w3-button ga-fp tut-button' and text()='Learn HTML']");

async function buildDriver() {
    let service = new chrome.ServiceBuilder(DRIVER_PATH);
    return new Builder().forBrowser("chrome").setChromeService(service).build();
}

async function openHomePage(driver) {
    await driver.get(BASE_URL);
    console.log("[INFO] Opened home page:", BASE_URL);
}

async function clickLearnHtmlButton(driver) {
    let learnHtmlButton = await driver.findElement(learnHtmlButtonLocator);
    await driver.executeScript("arguments[0].scrollIntoView(true); window.scrollBy(0, -100);", learnHtmlButton);
    await driver.wait(until.elementIsVisible(learnHtmlButton), 5000);
    await learnHtmlButton.click();
    console.log("[ACTION] Clicked 'Learn HTML' button");
}

async function verifyHtmlPage(driver) {
    let currentUrl = await driver.getCurrentUrl();
    if (currentUrl === EXPECTED_HTML_URL) {
        console.log("[PASS] Navigated to Learn HTML page:", currentUrl);
    } else {
        console.error("[FAIL] Expected:", EXPECTED_HTML_URL, "but got:", currentUrl);
    }
}

async function runTest() {
    let driver;
    try {
        driver = await buildDriver();
        await openHomePage(driver);
        await clickLearnHtmlButton(driver);
        await verifyHtmlPage(driver);
    } catch (error) {
        console.error("[ERROR]", error.message);
    } finally {
        if (driver) await driver.quit();
    }
}

runTest();
