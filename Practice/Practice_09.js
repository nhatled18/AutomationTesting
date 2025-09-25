const { Builder, By } = require("selenium-webdriver");    
const chrome = require("selenium-webdriver/chrome");
const path = require("path");

async function example9() {
    let service = new chrome.ServiceBuilder("C:\\webdriver\\bin\\chromedriver.exe");
    let driver;
    try {
        driver = await new Builder().forBrowser("chrome").setChromeService(service).build();
        await driver.get("https://the-internet.herokuapp.com/");
        await driver.findElement(By.linkText("Drag and Drop")).click();
        await driver.sleep(3000);
        let currentUrl = await driver.getCurrentUrl();
        if (currentUrl == "https://the-internet.herokuapp.com/drag_and_drop") {
            console.log("URL is correct");
        } else {
            console.log("URL is incorrect");
        }
        //actions

        let boxA = await driver.findElement(By.id("column-a"));
        let boxB = await driver.findElement(By.id("column-b"));
        await driver.actions({ bridge: true }).dragAndDrop(boxA, boxB).perform();
        await driver.sleep(3000);

        // Kiểm tra text sau khi drag and drop
        let textA = await boxA.getText();
        let textB = await boxB.getText();
        if (textA === "B" && textB === "A") {
            console.log("Drag and drop successful");
        } else {
            console.log("Drag and drop failed");
        }
    } catch (error) {
        console.error("Error:", error.message);
    } finally {
        if (driver) {
            await driver.quit();
        }
    }
}
example9();