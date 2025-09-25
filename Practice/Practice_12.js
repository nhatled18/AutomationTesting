const { Builder, By } = require("selenium-webdriver");
const chrome = require("selenium-webdriver/chrome");
const path = require("path");

async function example12() {
    let service = new chrome.ServiceBuilder("C:\\webdriver\\bin\\chromedriver.exe");
    let driver;
    try {
        driver = await new Builder()
            .forBrowser("chrome")
            .setChromeService(service)
            .build();
        await driver.get("https://the-internet.herokuapp.com/");
        await driver.findElement(By.linkText("Dynamic Controls")).click();
        await driver.sleep(3000);

        // Kiểm tra URL
        const currentUrl = await driver.getCurrentUrl();
        if (currentUrl === "https://the-internet.herokuapp.com/dynamic_controls") {
            console.log("URL is correct!");
        } else {
            console.log("URL is incorrect:", currentUrl);
        }

        // Remove checkbox
        await driver.findElement(By.xpath("//button[text()='Remove']")).click();
        await driver.sleep(3000);
        let message = await driver.findElement(By.id("message")).getText();
        console.log("Message after removal:", message);
        if (message === "It's gone!") {
            console.log("Checkbox removed successfully");
        }

        // Add checkbox
        await driver.findElement(By.xpath("//button[text()='Add']")).click();
        await driver.sleep(3000);
        message = await driver.findElement(By.id("message")).getText();
        console.log("Message after addition:", message);
        if (message === "It's back!") {
            console.log("Checkbox added successfully");
        }

        // Kiểm tra checkbox
        let checkbox = await driver.findElement(By.xpath("//input[@type='checkbox']"));
        if (await checkbox.isDisplayed()) {
            console.log("Checkbox is displayed");
        } else {
            console.log("Checkbox is not displayed");
        }
        await checkbox.click();
        if (await checkbox.isSelected()) {
            console.log("Checkbox is selected");
        } else {
            console.log("Checkbox is not selected");
        }
        await driver.sleep(3000);

        // Enable input
        await driver.findElement(By.xpath("//button[text()='Enable']")).click();
        await driver.sleep(3000);
        let inputField = await driver.findElement(By.xpath("//input[@type='text']"));
        message = await driver.findElement(By.id("message")).getText();
        console.log("Message after enabling input:", message);
        if (message === "It's enabled!") {
            console.log("Input field is enabled");
        } else {
            console.log("Input field is not enabled");
        }

        // Gõ text vào input
        await inputField.sendKeys("Selenium Test");
        await driver.sleep(3000);
        console.log("Input field value:", await inputField.getAttribute("value"));

        // Disable input
        await driver.findElement(By.xpath("//button[text()='Disable']")).click();
        await driver.sleep(3000);
        message = await driver.findElement(By.id("message")).getText();
        console.log("Message after disabling input:", message);
        if (message === "It's disabled!") {
            console.log("Input field is disabled");
        } else {
            console.log("Input field is not disabled");
        }

        // Clear input
        await inputField.clear();
        await driver.sleep(1000);
        if ((await inputField.getAttribute("value")) === "") {
            console.log("Input field is cleared");
        } else {
            console.log("Input field is not cleared");
        }
    } catch (error) {
        console.error("Error:", error.message);
    } finally {
        if (driver) {
            await driver.quit();
        }
    }
}
example12();