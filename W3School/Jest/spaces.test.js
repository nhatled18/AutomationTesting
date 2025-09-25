const { Builder, By, until } = require("selenium-webdriver");
const chrome = require("selenium-webdriver/chrome");

// Constants
const BASE_URL = "https://www.w3schools.com/";
const EXPECTED_URL = "https://www.w3schools.com/spaces/index.php";
const EXPECTED_URL_AFTER_CLICK_STARTED_FOR_FREE_BTN ="https://profile.w3schools.com/signup?redirect_url=https%3A%2F%2Fspaces.w3schools.com%2F&origin=https%3A%2F%2Fwww.w3schools.com%2Fspaces%2Findex.php";
const Term_of_Service_URL ="https://www.w3schools.com/about/about_copyright.asp";
const Privacy_Policy_URL ="https://www.w3schools.com/about/about_privacy.asp";
const SpacesRegisterData = require("./SpacesRegisterData.json");
let driver;

beforeAll(async () => {
  let service = new chrome.ServiceBuilder("C:\\webdriver\\bin\\chromedriver.exe");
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

describe("W3Schools Spaces Page Test Suite", () => {

  test("Navigate to Spaces page", async () => {
    let spacesBtn = await driver.findElement(By.xpath("//a[contains(text(),'Spaces')]"));
    expect(await spacesBtn.isDisplayed()).toBe(true);

    await spacesBtn.click();
    await driver.sleep(2000);

    await driver.wait(until.urlContains(EXPECTED_URL), 30000);

    const currentUrl = await driver.getCurrentUrl();
    expect(currentUrl).toEqual(expect.stringContaining(EXPECTED_URL));
  }, 40000);

  test("Click Get Started For Free button", async () => {
    let btn = await driver.findElement(
      By.xpath("//a[contains(@class,'spaces-button') and normalize-space()='Get Started for Free']")
    );
    await btn.click();
    await driver.sleep(2000);

    let currentUrl = await driver.getCurrentUrl();
    expect(currentUrl).toContain(EXPECTED_URL_AFTER_CLICK_STARTED_FOR_FREE_BTN);
  }, 20000);

  test.each(SpacesRegisterData.invalid)(
  "Fill the Create Account form with invalid data: %s",
  async ({ email, password, firstName, lastName, error }) => {
    const emailInput = await driver.wait(
      until.elementLocated(By.xpath("//input[@placeholder='email']")),
      5000
    );
    await emailInput.clear();
    await emailInput.sendKeys(email);

    const passwordInput = await driver.wait(
      until.elementLocated(By.xpath("//input[@placeholder='password']")),
      5000
    );
    await passwordInput.clear();
    await passwordInput.sendKeys(password);

    const firstNameInput = await driver.findElement(By.xpath("//input[@placeholder='first name']"));
    await firstNameInput.clear();
    await firstNameInput.sendKeys(firstName);

    const lastNameInput = await driver.findElement(By.xpath("//input[@placeholder='last name']"));
    await lastNameInput.clear();
    await lastNameInput.sendKeys(lastName);

    const createBtn = await driver.findElement(By.xpath("//button[@type='submit']//span[text()='Create account']"));
    await createBtn.click();
    await driver.sleep(1000);

    const errorElement = await driver.findElement(By.css(".error-message")); // chỉnh selector nếu khác
    const errorText = await errorElement.getText();
    expect(errorText).toContain(error);

    console.log(`❌ Invalid input: ${email}, ${firstName}, ${lastName} → ${errorText}`);
  }
  );

  test.each(SpacesRegisterData.valid)(
  "Fill the Create Account form with valid data: %s",
  async ({ email, password, firstName, lastName }) => {
    const emailInput = await driver.wait(
      until.elementLocated(By.xpath("//input[@placeholder='email']")),
      5000
    );
    await emailInput.clear();
    await emailInput.sendKeys(email);

    const passwordInput = await driver.wait(
      until.elementLocated(By.xpath("//input[@placeholder='password']")),
      5000
    );
    await passwordInput.clear();
    await passwordInput.sendKeys(password);

    const firstNameInput = await driver.findElement(By.xpath("//input[@placeholder='first name']"));
    await firstNameInput.clear();
    await firstNameInput.sendKeys(firstName);

    const lastNameInput = await driver.findElement(By.xpath("//input[@placeholder='last name']"));
    await lastNameInput.clear();
    await lastNameInput.sendKeys(lastName);

    expect(await emailInput.getAttribute("value")).toBe(email);
    expect(await passwordInput.getAttribute("value")).toBe(password);

    console.log(`✅ Filled form with: ${email}, ${firstName}, ${lastName}`);
  }
);

  test("Click Create Account button and check error", async () => {
    let createAccountBtn = await driver.wait(
      until.elementLocated(By.xpath("//button[normalize-space()='Create account']")),
      5000
    );
    await createAccountBtn.click();
    await driver.sleep(2000);

    let errorText = await driver.findElement(By.xpath("//div[contains(@class,'SignUpForm_error_text')]"));
    expect(await errorText.getText()).toContain("Password requires at least one special character");
  }, 20000);

  test("Click Google SignUp button", async () => {
    let googleBtn = await driver.findElement(By.xpath("//div[text()='Google']"));
    expect(await googleBtn.isDisplayed()).toBe(true);

    await googleBtn.click();
    await driver.sleep(2000);

    let handles = await driver.getAllWindowHandles();
    expect(handles.length).toBe(1);

    await driver.switchTo().window(handles[0]);
  }, 20000);

  test("Click Terms of Service link", async () => {
    await driver.sleep(2000);
    await driver.wait(until.elementLocated(By.xpath('//a[normalize-space()="Terms of Service"]')), 10000);
    await driver.findElement(By.linkText("Terms of Service")).click();

    let handles = await driver.getAllWindowHandles();
    expect(handles.length).toBeGreaterThan(1);

    await driver.switchTo().window(handles[handles.length - 1]);
    let currentUrl = await driver.getCurrentUrl();

    console.log("Current URL after clicking Terms of Service link:", currentUrl);
    expect(currentUrl).toBe(Term_of_Service_URL);
  }, 40000);

  test("Click Privacy Policy link", async () => {
    await driver.sleep(2000);
    await driver.wait(until.elementLocated(By.xpath('//a[normalize-space()="Privacy Policy"]')), 10000);
    await driver.findElement(By.linkText("Privacy Policy")).click();

    let handles = await driver.getAllWindowHandles();
    expect(handles.length).toBeGreaterThan(1);

    await driver.switchTo().window(handles[handles.length - 1]);
    let currentUrl = await driver.getCurrentUrl();

    console.log("Current URL after clicking Privacy Policy link:", currentUrl);
    expect(currentUrl).toBe(Privacy_Policy_URL);
  }, 40000);

});
