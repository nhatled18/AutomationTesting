const { Builder, By } = require("selenium-webdriver");
const chrome = require("selenium-webdriver/chrome");

jest.setTimeout(30000); // Timeout cho test

let driver;

beforeAll(async () => {
  const service = new chrome.ServiceBuilder("C:\\webdriver\\bin\\chromedriver.exe");
  driver = await new Builder()
    .forBrowser("chrome")
    .setChromeService(service)
    .build();

  await driver.get("https://www.w3schools.com/");
});

afterAll(async () => {
  if (driver) await driver.quit();
});

test("Check floating menu visibility and correct URL", async () => {
  const currentUrl = await driver.getCurrentUrl();
  expect(currentUrl).toBe("https://www.w3schools.com/");
  console.log("✅ URL is correct!");

  const floatingMenu = await driver.findElement(By.css("div.topnavcontainer"));
  const isDisplayed = await floatingMenu.isDisplayed();
  expect(isDisplayed).toBe(true);
  console.log("✅ Floating menu is displayed");

  await driver.sleep(2000);
  await driver.executeScript("window.scrollTo(0, document.body.scrollHeight);");
  await driver.sleep(2000);

  // Optional: check if menu still visible after scroll
  const stillVisible = await floatingMenu.isDisplayed();
  expect(stillVisible).toBe(true);
  console.log("✅ Floating menu remains visible after scroll");
});