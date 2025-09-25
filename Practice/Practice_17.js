const { Builder, By } = require("selenium-webdriver");
const chrome = require("selenium-webdriver/chrome");
const path = require("path");

async function example17() {
    let service = new chrome.ServiceBuilder("C:\\webdriver\\bin\\chromedriver.exe");
    let driver;
    try {
        driver = await new Builder()
            .forBrowser("chrome")
            .setChromeService(service)
            .build();

        await driver.get("https://the-internet.herokuapp.com/");
        await driver.findElement(By.linkText("File Upload")).click();
        await driver.sleep(3000);

        let currentUrl = await driver.getCurrentUrl();
        if (currentUrl === "https://the-internet.herokuapp.com/upload") {
            console.log("URL is correct!");
        } else {
            console.log("URL is incorrect:", currentUrl);
        }

        // Upload file using Choose File button
        let chooseFileButton = await driver.findElement(By.id("file-upload"));
        let filePath = "D:\\genshin impact\\acc 2 cua nghi .txt";
        await chooseFileButton.sendKeys(filePath);
        console.log("File selected successfully");

        // Click the upload button to submit
        await driver.findElement(By.id("file-submit")).click();
        await driver.sleep(2000);

        // Check drag-drop box
        await driver.navigate().back();
        await driver.sleep(2000);

        let borderRedBox = await driver.findElement(By.id("drag-drop-upload"));
        let isDisplayed = await borderRedBox.isDisplayed();
        if (isDisplayed) {
            console.log("Border Red Box is displayed");
        } else {
            console.log("Border Red Box is not displayed");
        }

        // Try uploading another file (simulate drag-drop by sending file to input again)
        chooseFileButton = await driver.findElement(By.id("file-upload"));
        filePath = "D:\\genshin impact\\acc thư .txt";
        await chooseFileButton.sendKeys(filePath);
        console.log("Second file selected successfully");

        await driver.findElement(By.id("file-submit")).click();
        await driver.sleep(2000);

    } catch (error) {
        console.error("Error:", error.message);
    } finally {
        if (driver) {
            await driver.quit();
        }
    }
}

example17();