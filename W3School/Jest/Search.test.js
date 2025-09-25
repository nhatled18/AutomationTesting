const { Builder, By, Key } = require("selenium-webdriver");
const chrome = require("selenium-webdriver/chrome");

const DRIVER_PATH = "C:\\webdriver\\bin\\chromedriver.exe";
const BASE_URL = "https://www.w3schools.com/";

let driver;

beforeAll(async () => {
  const service = new chrome.ServiceBuilder(DRIVER_PATH);
  driver = await new Builder().forBrowser("chrome").setChromeService(service).build();
  await driver.get(BASE_URL);
}, 30000);

afterAll(async () => {
  if (driver) {
    await driver.quit();
  }
});

test("Search for 'HTML' and verify search result page", async () => {
  const currentUrl = await driver.getCurrentUrl();
  expect(currentUrl).toBe(BASE_URL);

  const searchBox = await driver.findElement(By.id("search2"));
  await searchBox.sendKeys("HTML", Key.RETURN);

  await driver.sleep(3000); 

  const resultUrl = await driver.getCurrentUrl();
  expect(resultUrl).toContain("https://www.w3schools.com/html/default.asp");
}, 60000);
