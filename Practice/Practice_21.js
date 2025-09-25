const { Builder, By } = require("selenium-webdriver");
const chrome = require("selenium-webdriver/chrome");

async function example21() {
    let service = new chrome.ServiceBuilder("C:\\webdriver\\bin\\chromedriver.exe");
    let driver;
    try {
        driver = await new Builder()
            .forBrowser("chrome")
            .setChromeService(service)
            .build();

        await driver.get("https://the-internet.herokuapp.com/");
        await driver.findElement(By.linkText("Frames")).click();
        await driver.sleep(2000);

        const currentUrl = await driver.getCurrentUrl();
        if (currentUrl === "https://the-internet.herokuapp.com/frames") {
            console.log("URL is correct!");
        } else {
            console.log("URL is incorrect:", currentUrl);
        }

        await driver.findElement(By.linkText("Nested Frames")).click();
        await driver.sleep(2000);

        
        await driver.switchTo().frame(await driver.findElement(By.name("frame-top")));

       
        await driver.switchTo().frame(await driver.findElement(By.name("frame-left")));
        let leftFrameText = await driver.findElement(By.tagName("body")).getText();
        console.log("Text in the left frame:", leftFrameText);
        await driver.sleep(1000);

       
        await driver.switchTo().parentFrame();

       
        await driver.switchTo().frame(await driver.findElement(By.name("frame-middle")));
        let middleFrameText = await driver.findElement(By.id("content")).getText();
        console.log("Text in the middle frame:", middleFrameText);
        await driver.sleep(1000);

        
        await driver.switchTo().parentFrame();

        
        await driver.switchTo().frame(await driver.findElement(By.name("frame-right")));
        let rightFrameText = await driver.findElement(By.tagName("body")).getText();
        console.log("Text in the right frame:", rightFrameText);
        await driver.sleep(1000);

       
        await driver.switchTo().defaultContent();

        
        await driver.switchTo().frame(await driver.findElement(By.name("frame-bottom")));
        let bottomFrameText = await driver.findElement(By.tagName("body")).getText();
        console.log("Text in the bottom frame:", bottomFrameText);
        await driver.sleep(1000);

    

    } catch (error) {
        console.error("Error:", error.message);
    } finally {
        if (driver) {
            await driver.quit();
        }
    }
}

example21();
