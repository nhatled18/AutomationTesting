const { Builder, By, until } = require("selenium-webdriver");
const chrome = require("selenium-webdriver/chrome");
const loginData = require("./SignInData.json"); // JSON chứa valid & invalid

const DRIVER_PATH = "C:\\webdriver\\bin\\chromedriver.exe";
const BASE_URL = "https://www.w3schools.com/";

let driver;

async function buildDriver() {
  const service = new chrome.ServiceBuilder(DRIVER_PATH);
  return await new Builder().forBrowser("chrome").setChromeService(service).build();
}

jest.setTimeout(60000); // Tổng timeout cho toàn bộ suite

describe("W3Schools Sign In Form Validation", () => {
  beforeAll(async () => {
    driver = await buildDriver();
    await driver.get(BASE_URL);

    // Click nút Sign In để mở form
    const loginBtn = await driver.wait(until.elementLocated(By.id("tnb-login-btn")), 10000);
    await driver.wait(until.elementIsVisible(loginBtn), 5000);
    await loginBtn.click();
    await driver.sleep(2000);
  });

  afterAll(async () => {
    if (driver) await driver.quit();
  });

  // ✅ VALID CASES
  test.each(loginData.valid)(
    "Valid login with email: %s",
    async ({ email, password }) => {
      const emailInput = await driver.findElement(By.css("input[type='email']"));
      const passwordInput = await driver.findElement(By.css("input[type='password']"));

      await emailInput.clear();
      await emailInput.sendKeys(email);
      await passwordInput.clear();
      await passwordInput.sendKeys(password);

      console.log(`✅ Valid input: ${email} / ${password}`);

      // Có thể thêm kiểm tra không có lỗi hiển thị
      // Ví dụ: kiểm tra không có class "error" hoặc không có thông báo lỗi
    }
  );

  // ❌ INVALID CASES
  test.each(loginData.invalid)(
    "Invalid login with email: %s",
    async ({ email, password, error }) => {
      const emailInput = await driver.findElement(By.css("input[type='email']"));
      const passwordInput = await driver.findElement(By.css("input[type='password']"));

      await emailInput.clear();
      await emailInput.sendKeys(email);
      await passwordInput.clear();
      await passwordInput.sendKeys(password);

      const submitBtn = await driver.findElement(By.xpath('//*[@id="loginFormElement"]/button'));
      await submitBtn.click();
      await driver.sleep(1000);

      // Kiểm tra lỗi hiển thị
      const errorMsg = await driver.findElement(By.css(".error-message")); // chỉnh selector nếu cần
      const text = await errorMsg.getText();
      expect(text).toContain(error);
      console.log(`❌ Invalid input: ${email} → ${text}`);
    }
  );
});
