const {Builder,By } = require("selenium-webdriver")
const chrome = require("selenium-webdriver/chrome");
const path = require("path");
async function example18() {
    let service = new chrome.ServiceBuilder("C:\\webdriver\\bin\\chromedriver.exe");
    let driver;
    try {
        driver = await new Builder()
            .forBrowser("chrome")
            .setChromeService(service)
            .build();
        await driver.get("https://the-internet.herokuapp.com/");
        await driver.findElement(By.linkText("Floating Menu")).click();
        await driver.sleep(3000);
        // Kiểm tra URL
        let currentUrl = await driver.getCurrentUrl();
        if (currentUrl === "https://the-internet.herokuapp.com/floating_menu") {
            console.log("URL is correct!");
        } else {
            console.log("URL is incorrect:", currentUrl);
        }
        await driver.sleep(2000);
        // Scroll xuống dưới cùng của trang
        await driver.executeScript("window.scrollTo(0, document.body.scrollHeight);");
        await driver.sleep(2000);
        let floatingMenu = await driver.findElement(By.id("menu"));
        let isDisplayed = await floatingMenu.isDisplayed();
        if (isDisplayed) {
            console.log("Floating menu is displayed");
        } else {
            console.log("Floating menu is not displayed");
        }

    } catch (error) {
        console.error("Error:", error.message);
    } finally {
        if (driver) {
            await driver.quit();
        }
    }
}

example18();
