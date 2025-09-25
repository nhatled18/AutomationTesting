const { Builder, By, until } = require("selenium-webdriver");
const chrome = require("selenium-webdriver/chrome");

const DRIVER_PATH = "C:\\webdriver\\bin\\chromedriver.exe";
const BASE_URL = "https://www.w3schools.com/";

describe("W3Schools Sign In Flow", () => {
  let driver;

  beforeAll(async () => {
    let service = new chrome.ServiceBuilder(DRIVER_PATH);
    driver = await new Builder()
      .forBrowser("chrome")
      .setChromeService(service)
      .build();

    await driver.get(BASE_URL);
    await driver.manage().window().maximize();
  }, 30000);

  afterAll(async () => {
    if (driver) await driver.quit();
  }, 20000);

  test("Full Sign In Flow with Google", async () => {
    let loginBtn = await driver.wait(
      until.elementLocated(By.id("tnb-login-btn")),
      10000
    );
    await driver.wait(until.elementIsVisible(loginBtn), 5000);
    await driver.wait(until.elementIsEnabled(loginBtn), 5000);
    await loginBtn.click();
    console.log("Clicked on Sign In button");
    await driver.sleep(2000);

    // Click Google button
    let googleBtn = await driver.wait(
      until.elementLocated(By.xpath("//button[contains(@class,'social-button google')]")),
      10000
    );
    await googleBtn.click();
    console.log("Clicked Google button");
    await driver.sleep(2000);

    let windows = await driver.getAllWindowHandles();
    if (windows.length > 1) {
      await driver.switchTo().window(windows[1]);
      console.log("Switched to Google sign-in window");
      expect(true).toBe(true); 
    } else {
      console.log("No new window opened");
      expect(false).toBe(true);
    }
  }, 60000); 
});
