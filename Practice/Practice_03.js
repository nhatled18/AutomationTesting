const { Builder, By } = require("selenium-webdriver");
const chrome = require("selenium-webdriver/chrome");
const path = require("path");

async function CheckBasicAuth() {
    let service = new chrome.ServiceBuilder("C:\\webdriver\\bin\\chromedriver.exe");    
    let driver;
    try {
        driver = await new Builder()
            .forBrowser("chrome")
            .setChromeService(service)
            .build();
        await driver.get("https://admin:admin@the-internet.herokuapp.com/");
        await driver.findElement(By.linkText("Basic Auth")).click();
        await driver.sleep(3000); // chờ 3 giây để nhìn thấy trình duyệt
        const currentUrl = await driver.getCurrentUrl();
        if (currentUrl === "https://the-internet.herokuapp.com/basic_auth") {
            console.log("URL is correct!");
        } else {
            console.log("URL is incorrect:", currentUrl);
        }
    await driver.sleep(3000); // chờ 3 giây để nhìn thấy trình duyệt
    await driver.findElement(By.xpath("//p[contains(text(),'Congratulations! You must have the proper credenti')]"));
    } catch (error) {
        console.error("Error:", error.message);
    } finally {
        if (driver) {
            await driver.quit();
        }
    }
}
CheckBasicAuth();