const { Builder, By } = require("selenium-webdriver");
const chrome = require("selenium-webdriver/chrome");
const path = require("path");

async function example14() {
    let service = new chrome.ServiceBuilder("C:\\webdriver\\bin\\chromedriver.exe");
    let driver;
    try {
        driver = await new Builder()
            .forBrowser("chrome")
            .setChromeService(service)
            .build();
        await driver.get("https://the-internet.herokuapp.com/");
        await driver.findElement(By.linkText("Entry Ad")).click();
        await driver.sleep(3000);

        // Kiểm tra URL
        let currentUrl = await driver.getCurrentUrl();
        if (currentUrl === "https://the-internet.herokuapp.com/entry_ad") {
            console.log("URL is correct!");
        } else {
            console.log("URL is incorrect:", currentUrl);
        }
        await driver.sleep(2000);

        // Kiểm tra modal quảng cáo hiển thị
        let advertisement = await driver.findElement(By.id("modal"));
        let isDisplayed = await advertisement.isDisplayed();
        if (isDisplayed) {
            console.log("Advertisement is displayed");
        } else {
            console.log("Advertisement is not displayed");
        }

        // Đóng quảng cáo
        let closeButton = await driver.findElement(By.css(".modal-footer > p"));
        await closeButton.click();
        console.log("Advertisement closed");
        await driver.sleep(2000);

        // Lấy lại element "click here" sau khi modal đã đóng
        let reEnableAdvertisement = await driver.findElement(By.linkText("click here"));
        await reEnableAdvertisement.click();
        console.log("clicked successfully");
        await driver.sleep(2000);

        // Refresh lại trang để modal hiện lại
        await driver.navigate().refresh();
        await driver.sleep(2000);

        // Kiểm tra lại modal
        advertisement = await driver.findElement(By.id("modal"));
        modalVisible = await advertisement.isDisplayed();
        if (modalVisible) {
            console.log("Advertisement is displayed again after refresh");
        } else {
            console.log("Advertisement is not displayed after refresh");
        }
        await driver.sleep(2000);
    } catch (error) {
        console.error("Error:", error.message);
    } finally {
        if (driver) {
            await driver.quit();
        }
    }
}
example14();