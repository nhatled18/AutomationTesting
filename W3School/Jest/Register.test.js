const { Builder, By, until } = require("selenium-webdriver");
const chrome = require("selenium-webdriver/chrome");

const DRIVER_PATH = "C:\\webdriver\\bin\\chromedriver.exe";
const BASE_URL = "https://www.w3schools.com/";
const registerData = require("./RegisterData.json");

let driver;

async function buildDriver() {
  let service = new chrome.ServiceBuilder(DRIVER_PATH);
  return await new Builder().forBrowser("chrome").setChromeService(service).build();
}

describe("W3Schools Sign Up Test Suite", () => {
  beforeAll(async () => {
    driver = await buildDriver();
    await driver.get(BASE_URL);
  }, 30000); // timeout 30s

  afterAll(async () => {
    if (driver) await driver.quit();
  }, 20000);

  test("Click Sign In button", async () => {
    let loginBtn = await driver.wait(
      until.elementLocated(By.id("tnb-login-btn")),
      10000
    );
    await driver.wait(until.elementIsVisible(loginBtn), 5000);
    await driver.wait(until.elementIsEnabled(loginBtn), 5000);
    await loginBtn.click();
    console.log("Clicked on Sign In button");
    await driver.sleep(2000);
  }, 20000);

  test("Click Register button", async () => {
    let registerBtn = await driver.wait(
      until.elementLocated(By.id("tnb-login-dropdown-signup-link")),
      10000
    );
    await driver.wait(until.elementIsVisible(registerBtn), 5000);
    await driver.wait(until.elementIsEnabled(registerBtn), 5000);
    await registerBtn.click();
    console.log("Clicked on Register button");
    await driver.sleep(2000);
  }, 20000);

  test("Check password requirements", async () => {
    const passwordInput = await driver.wait(
      until.elementLocated(By.id("tnb-signup-password")),
      5000
    );
    await passwordInput.click();
    const popover = await driver.wait(
      until.elementLocated(By.id("password-requirements-popover")),
      5000
    );
    const requirements = await popover.getText();
    console.log("Password requirements:\n", requirements);
  }, 20000);


test.each(registerData.valid)(
  "Register with valid data: %s",
  async ({ email, firstName, lastName, password }) => {
    await driver.findElement(By.id("tnb-signup-email")).clear();
    await driver.findElement(By.id("tnb-signup-email")).sendKeys(email);

    await driver.findElement(By.id("tnb-signup-first-name")).clear();
    await driver.findElement(By.id("tnb-signup-first-name")).sendKeys(firstName);

    await driver.findElement(By.id("tnb-signup-last-name")).clear();
    await driver.findElement(By.id("tnb-signup-last-name")).sendKeys(lastName);

    await driver.findElement(By.id("tnb-signup-password")).clear();
    await driver.findElement(By.id("tnb-signup-password")).sendKeys(password);

    console.log(` Registered with: ${email}, ${firstName}, ${lastName}, ${password}`);
  }
);
test.each(registerData.invalid)(
  "Register with invalid data: %s",
  async ({ email, firstName, lastName, password }) => {
    await driver.findElement(By.id("tnb-signup-email")).clear();
    await driver.findElement(By.id("tnb-signup-email")).sendKeys(email);

    await driver.findElement(By.id("tnb-signup-first-name")).clear();
    await driver.findElement(By.id("tnb-signup-first-name")).sendKeys(firstName);

    await driver.findElement(By.id("tnb-signup-last-name")).clear();
    await driver.findElement(By.id("tnb-signup-last-name")).sendKeys(lastName);

    await driver.findElement(By.id("tnb-signup-password")).clear();
    await driver.findElement(By.id("tnb-signup-password")).sendKeys(password);

    console.log(`Registered with: ${email}, ${firstName}, ${lastName}, ${password}`);
  }
);
  test("Click Create account button", async () => {
    let createBtn = await driver.wait(
      until.elementLocated(By.xpath("//button[@type='submit']//span[text()='Create account']")),
      10000
    );
    await createBtn.click();
    console.log("Clicked Create account button");
    await driver.sleep(2000);
  }, 20000);
});

