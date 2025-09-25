const { Builder } = require("selenium-webdriver");
const chrome = require("selenium-webdriver/chrome");

const DRIVER_PATH = "C:\\webdriver\\bin\\chromedriver.exe";
let driver;

async function buildDriver() {
  let service = new chrome.ServiceBuilder(DRIVER_PATH);
  return await new Builder().forBrowser("chrome").setChromeService(service).build();
}

describe("Access W3Schools Test Suite", () => {
  beforeAll(async () => {
    driver = await buildDriver();
  }, 20000);

  afterAll(async () => {
    if (driver) await driver.quit();
  }, 20000);

  test("Check W3Schools homepage URL", async () => {
    await driver.get("https://www.w3schools.com/");
    const currentUrl = await driver.getCurrentUrl();
    console.log("Current URL:", currentUrl);
    expect(currentUrl).toBe("https://www.w3schools.com/");
  }, 15000);
});
