const { Builder, By } = require("selenium-webdriver");
const chrome = require("selenium-webdriver/chrome");
const path = require("path");

async function example11() {
    let service = new chrome.ServiceBuilder("C:\\webdriver\\bin\\chromedriver.exe");
    let driver;
    try {
        driver = await new Builder()
            .forBrowser("chrome")
            .setChromeService(service)
            .build();
        await driver.get("https://the-internet.herokuapp.com/");
        await driver.findElement(By.linkText("Dynamic Content")).click();
        await driver.sleep(3000);
        const currentUrl = await driver.getCurrentUrl();
        if (currentUrl === "https://the-internet.herokuapp.com/dynamic_content") {
            console.log("URL is correct!");
        } else {
            console.log("URL is incorrect:", currentUrl);
        }
        await driver.sleep(3000);
        // get content before and after refresh
        let contentBefore = await driver.findElement(By.css("div#content")).getText();

        await driver.findElement(By.linkText("click here")).click();
        await driver.sleep(3000);
        let contentAfter = await driver.findElement(By.css("div#content")).getText();
        if (contentAfter != contentBefore) {
            console.log("Content has changed");
        } else {
            console.log("Content has not changed");
        }
    } catch (error) {
        console.error("Error:", error.message);
    } finally {
        if (driver) {
            await driver.quit();
        }
    }
}
example11();