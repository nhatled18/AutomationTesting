const{Builder,By,Key,until} = require("selenium-webdriver");
const chrome = require("selenium-webdriver/chrome");
const DRIVER_PATH = "C:\\webdriver\\bin\\chromedriver.exe";
const BASE_URL = "https://www.w3schools.com/";

async function buildDriver() {
    let service = new chrome.ServiceBuilder(DRIVER_PATH);
    let driver = await new Builder()
        .forBrowser("chrome")
        .setChromeService(service)
        .build();
    return driver;
}

async function getPasswordInput(driver) {
    return await driver.wait(
        until.elementLocated(By.id("tnb-signup-password")),
        5000
    );
}

async function clickSignInButton (driver) {
    let loginBtn = await driver.wait(
    until.elementLocated(By.id("tnb-login-btn")),
    10000
);
    await driver.wait(until.elementIsVisible(loginBtn), 5000);
    await driver.wait(until.elementIsEnabled(loginBtn), 5000);
    await loginBtn.click();
    console.log("Clicked on Sign In button");
    await driver.sleep(2000);
}
async function clickRegiser(driver) {
    let registerBtn = await driver.wait(
    until.elementLocated(By.id("tnb-login-dropdown-signup-link")),
    10000
);
    await driver.wait(until.elementIsVisible(registerBtn), 5000);
    await driver.wait(until.elementIsEnabled(registerBtn), 5000);
    await registerBtn.click();
    console.log("Clicked on Register button");
    await driver.sleep(2000);
}

async function checkPasswordRequirements(driver){
   let passwordInput= await getPasswordInput(driver)

    // Focus vào ô password nhưng không nhập gì (value = "")
    await passwordInput.click();

    // Đợi popup hiện ra
    const popover = await driver.wait(
        until.elementLocated(By.id("password-requirements-popover")),
        5000
    );

    // Lấy tất cả requirement trong popup
    const requirements = await popover.getText();
    console.log("Password requirements:\n", requirements);
}

async function InputWhenClickBtnRegisterSuccesfully(driver) {
   let emailInput = await driver.wait(
    until.elementLocated(By.id("tnb-signup-email")),
    10000
);
    await driver.wait(until.elementIsVisible(emailInput), 5000);
    await driver.wait(until.elementIsEnabled(emailInput), 5000);
    await emailInput.sendKeys("testuser@example.com");
    console.log("Input Email");
    await driver.sleep(2000);

let FirstnameInput=driver.findElement(By.xpath("//input[@id='tnb-signup-first-name']"));
await driver.wait(until.elementIsVisible(FirstnameInput), 5000);
    await driver.wait(until.elementIsEnabled(FirstnameInput), 5000);
    await FirstnameInput.sendKeys("testuser");
    console.log("Input First Name");
    await driver.sleep(2000);

    let lastNameInput = await driver.wait(
    until.elementLocated(By.id("tnb-signup-last-name")),
    10000
);
    await driver.wait(until.elementIsVisible(lastNameInput), 5000);
    await driver.wait(until.elementIsEnabled(lastNameInput), 5000);
    await lastNameInput.sendKeys("testuser");
    console.log("Input Last Name");
    await driver.sleep(2000);


    let passwordInput= await getPasswordInput(driver)
    await passwordInput.click();
    await driver.sleep(2000);
    await driver.wait(until.elementIsVisible(passwordInput), 5000);
    await driver.wait(until.elementIsEnabled(passwordInput), 5000);
    await passwordInput.sendKeys("Test@1234");
    console.log("Input Password");
    await driver.sleep(2000);   
}
async function ClickRegisterButtonAfterFillSuccesfully(driver) {
    let createBtn = await driver.wait(
   until.elementLocated(By.xpath("//button[@type='submit']//span[text()='Create account']")),
   10000
);
await createBtn.click();
console.log("Clicked Create account button");
}


async function runTest() {
    let driver = await buildDriver();
    try {
        await driver.get(BASE_URL);
        await clickSignInButton(driver);
        await clickRegiser(driver);
        await checkPasswordRequirements(driver)
        await InputWhenClickBtnRegisterSuccesfully(driver);
        await ClickRegisterButtonAfterFillSuccesfully(driver);
    } catch (error) {
        console.error("Error occurred during test execution:", error);
    } finally {
        await driver.quit();
    }
}
runTest();