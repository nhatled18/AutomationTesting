const { Builder, By, until } = require("selenium-webdriver");
const chrome = require("selenium-webdriver/chrome");

const BASE_URL = "https://www.w3schools.com/";
const DRIVER_PATH = "C:\\webdriver\\bin\\chromedriver.exe";
const EXPECTED_TUTORIALS_URL = "https://www.w3schools.com/html/default.asp";
const EXPECTED_REFERENCE_URL = "https://www.w3schools.com/tags/default.asp";

let driver;

beforeAll(async () => {
  const service = new chrome.ServiceBuilder(DRIVER_PATH);
  driver = await new Builder().forBrowser("chrome").setChromeService(service).build();
  await driver.get(BASE_URL);
}, 30000);

afterAll(async () => {
  await driver.quit();
});

test("Page top is displayed", async () => {
  const pageTop = await driver.findElement(By.xpath("//div[@class='w3-bar notranslate w3-white']"));
  expect(await pageTop.isDisplayed()).toBe(true);
});

test("Tutorial button is displayed", async () => {
  const tutorialButton = await driver.findElement(By.xpath("//a[contains(text(),'Tutorials')]"));
  expect(await tutorialButton.isDisplayed()).toBe(true);
});

test("Hover over Tutorial button changes background color", async () => {
  const tutorialButton = await driver.findElement(By.xpath("//a[contains(text(),'Tutorials')]"));
  const before = await tutorialButton.getCssValue("background-color");
  await driver.actions({ bridge: true }).move({ origin: tutorialButton }).perform();
  await driver.sleep(2000);
  const after = await tutorialButton.getCssValue("background-color");
  console.log("Before hover:", before);
  console.log("After hover:", after);
 try {
  expect(after).not.toEqual(before);
} catch (error) {
  console.error("❌ Expectation failed:", error.message);
  throw error;
}
});

test("Click Tutorial button and verify menu appears", async () => {
  const tutorialButton = await driver.findElement(By.xpath("//a[contains(text(),'Tutorials')]"));
  await tutorialButton.click();
  const menu = await driver.wait(until.elementLocated(By.id("nav_tutorials")), 10000);
  expect(await menu.isDisplayed()).toBe(true);
});

test("Count tutorial items after click", async () => {
  const itemsLocator = By.xpath("//div[@id='tutorials_list']//a");
  await driver.wait(until.elementLocated(itemsLocator), 10000);
  const items = await driver.findElements(itemsLocator);
  expect(items.length).toBeGreaterThan(0);
},60000);

test("Click first tutorial item and verify navigation", async () => {
  const items = await driver.wait(
    until.elementsLocated(By.xpath("//a[contains(@class,'ws-btn acclink-text')]")),
    10000
  );
  await items[0].click();
  const currentUrl = await driver.getCurrentUrl();
  expect(currentUrl).toBe(EXPECTED_TUTORIALS_URL);
},60000);

test("Navigate back and click Reference item", async () => {
  await driver.navigate().back();
  await driver.sleep(2000);
  const referenceLocator = By.xpath("//a[contains(@class,'ga-top-drop-ref-html')]");
  const element = await driver.wait(until.elementLocated(referenceLocator), 10000);
  await driver.wait(until.elementIsVisible(element), 10000);
  await element.click();
  const currentUrl = await driver.getCurrentUrl();
  expect(currentUrl).toBe(EXPECTED_REFERENCE_URL);
});
