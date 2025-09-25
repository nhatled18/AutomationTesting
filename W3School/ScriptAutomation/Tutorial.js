const { Builder, By,until } = require("selenium-webdriver");
const chrome = require("selenium-webdriver/chrome");

const BASE_URL = "https://www.w3schools.com/";

const DRIVER_PATH = "C:\\webdriver\\bin\\chromedriver.exe";
const EXPECTED_TUTORIALS_URL = "https://www.w3schools.com/html/default.asp";
const EXPECTED_REFERENCE_URL = "https://www.w3schools.com/tags/default.asp";

const PageTopLocator = By.xpath("//div[@class='w3-bar notranslate w3-white']");
const TutorialButtonLocator = By.xpath("//a[contains(text(),'Tutorials')]");

async function buildDriver() {
    let service = new chrome.ServiceBuilder(DRIVER_PATH);
    let driver = await new Builder()
        .forBrowser("chrome")
        .setChromeService(service)
        .build();
    return driver;
}

async function findPageTop(driver) {
    let pageTop = await driver.findElement(PageTopLocator);
    let isDisplayed = await pageTop.isDisplayed();
    console.log("Page top is displayed:", isDisplayed);
    return isDisplayed;
}

async function verifyTutorialButton(driver) {
    let tutorialButton = await driver.findElement(TutorialButtonLocator);
    let isDisplayed = await tutorialButton.isDisplayed();
    console.log("Tutorial button is displayed:", isDisplayed);
    return isDisplayed;
}

async function getColorBeforeHover(driver) {
    let tutorialButton = await driver.findElement(TutorialButtonLocator);
    let colorBeforeHover = await tutorialButton.getCssValue("color");
    console.log("Color before hover:", colorBeforeHover);
    return colorBeforeHover;
}

async function hoverOverTutorialButton(driver) {
    let tutorialButton = await driver.findElement(TutorialButtonLocator);
    await driver.actions({ bridge: true }).move({ origin: tutorialButton }).perform();
    await driver.sleep(2000);
    console.log("Hovered over Tutorial button");
}

async function backgroundColorBeforeHover(driver) {
    let tutorialButton = await driver.findElement(TutorialButtonLocator);
    let backgroundColorBeforeHover = await tutorialButton.getCssValue("background-color");
    console.log("Background color before hover:", backgroundColorBeforeHover);
    return backgroundColorBeforeHover;
}

async function backgroundColorAfterHover(driver) {
    let tutorialButton = await driver.findElement(TutorialButtonLocator);
    let backgroundColorAfterHover = await tutorialButton.getCssValue("background-color");
    console.log("Background color after hover:", backgroundColorAfterHover);
    return backgroundColorAfterHover;
}

async function TutorialClick(driver) {
    let tutorialButton = await driver.findElement(TutorialButtonLocator);
    await tutorialButton.click();
    console.log("Clicked on Tutorial button");
}

async function verifyMenuAfterClickTutorial(driver) {

    
    const menuLocator = By.id("nav_tutorials");
    let menu = await driver.wait(until.elementIsVisible(await driver.findElement(menuLocator)), 100000);

    let isDisplayed = await menu.isDisplayed();
    console.log("Tutorials menu is displayed after click:", isDisplayed);
    return isDisplayed;
}

async function CountTheItemInTheTutorialsAfterClick(driver) {
    const itemsLocator = By.xpath("//div[@id='tutorials_list']//a");
    

    await driver.wait(until.elementLocated(itemsLocator), 10000);
    await driver.wait(until.elementIsVisible(driver.findElement(itemsLocator)), 10000);
    
    let items = await driver.findElements(itemsLocator);
    for (let i = 0; i < items.length; i++) {
        let text = await items[i].getText();

        // Nếu getText() rỗng thì fallback qua textContent
        if (!text) {
            text = await items[i].getAttribute("textContent");
        }

        console.log(`Item ${i + 1}: ${text.trim()}`);
    }

    console.log("Number of tutorial items:", items.length);
    return items.length;
}

async function onclickTutorialItem(driver) {
    let items = await driver.wait(
        until.elementsLocated(By.xpath("//a[contains(@class,'ws-btn acclink-text')]")),
        10000
    );

    if (items.length > 0) {
        await items[0].click();
        console.log("Clicked on the first tutorial item");
    } else {
        console.log("No tutorial items found to click");
    }
}
async function verifyNavigationAfterClickTutorialItem(driver) {
    let currentUrl = await driver.getCurrentUrl();
    console.log("Current URL after clicking tutorial item:", currentUrl);
    return currentUrl === EXPECTED_TUTORIALS_URL;
}

async function Getback(driver) {
    await driver.navigate().back();
    console.log("Navigated back to the previous page");
     await driver.sleep(20000);
}

async function onClickReferenceItem(driver) {
    await TutorialClick(driver);
    await driver.sleep(2000);
    const referenceLocator = By.xpath("//a[contains(@class,'ga-top-drop-ref-html')]");

    // Chờ cho element xuất hiện trong DOM
    await driver.wait(until.elementLocated(referenceLocator), 10000);

    // Chờ cho element hiển thị (visible) và có thể click
    let element = await driver.wait(until.elementIsVisible(driver.findElement(referenceLocator)), 10000);

    await driver.wait(until.elementIsEnabled(element), 10000);

    await element.click();
}

async function verifyNavigationAfterClickReferenceItem(driver) {
    let currentUrl = await driver.getCurrentUrl();
    console.log("Current URL after clicking References link:", currentUrl);
    return currentUrl === EXPECTED_REFERENCE_URL;
}

async function runTest() {
    let driver = await buildDriver();
    try {
        await driver.get(BASE_URL);
        await findPageTop(driver);
        await verifyTutorialButton(driver);
        await getColorBeforeHover(driver);
        await backgroundColorBeforeHover(driver);
        await hoverOverTutorialButton(driver);
        await backgroundColorAfterHover(driver);
        await TutorialClick(driver);
        await verifyMenuAfterClickTutorial(driver);
        await CountTheItemInTheTutorialsAfterClick(driver);
        await onclickTutorialItem(driver);
        await verifyNavigationAfterClickTutorialItem(driver);
        await Getback(driver);
        await onClickReferenceItem(driver);
        await verifyNavigationAfterClickReferenceItem(driver);
    } catch (error) {
        console.error("Error occurred during test execution:", error);
    } finally {
        await driver.quit();
    }
}


runTest();