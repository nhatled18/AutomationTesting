const { Builder, By } = require("selenium-webdriver");
const chrome = require("selenium-webdriver/chrome");
const path = require("path");

async function example8() {
    let service = new chrome.ServiceBuilder("C:\\webdriver\\bin\\chromedriver.exe");
    let driver;
    try {
        driver = await new Builder()
            .forBrowser("chrome")
            .setChromeService(service)
            .build();
        await driver.get("https://the-internet.herokuapp.com/");
        await driver.findElement(By.linkText("Disappearing Elements")).click();
        await driver.sleep(3000);
        let currentUrl = await driver.getCurrentUrl();
        if (currentUrl === "https://the-internet.herokuapp.com/disappearing_elements") {
            console.log("URL is correct!");
        } else {
            console.log("URL is incorrect:", currentUrl);
        }

        // Verify color before hover
        let homeBtn = await driver.findElement(By.linkText("Home"));
        let colorBefore = await homeBtn.getCssValue("color");
        console.log("Home button color before hover:", colorBefore);

        // Hover over the button
        const actions = driver.actions({ async: true });
        await actions.move({ origin: homeBtn }).perform();
        await driver.sleep(2000);

        // Get color after hover
        let colorAfter = await homeBtn.getCssValue("color");
        console.log("Home button color after hover:", colorAfter);

        if (colorBefore !== colorAfter) {
            console.log("Hover effect is working!");
        } else {
            console.log("Hover effect is not working.");
        }
    } catch (error) {
        console.error("Error:", error.message);
    } finally {
        if (driver) {
            await driver.quit();
        }
    }
}

example8();
