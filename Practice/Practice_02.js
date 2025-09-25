const { Builder, By } = require("selenium-webdriver");
const chrome = require("selenium-webdriver/chrome");


async function  CheckAddRemoveElements() {
    // Đảm bảo đường dẫn chromedriver.exe là đúng và đã tải phiên bản phù hợp với Chrome
    let service = new chrome.ServiceBuilder("C:\\webdriver\\bin\\chromedriver.exe");
    let driver;
    try {
        driver = await new Builder()
            .forBrowser("chrome")
            .setChromeService(service)
            .build();

        await driver.get("https://the-internet.herokuapp.com/");
        await driver.findElement(By.linkText("Add/Remove Elements")).click();
        await driver.sleep(3000); // chờ 3 giây để nhìn thấy trình duyệt
        await driver.findElement(By.xpath("//button[@onclick='addElement()']")).click();
        await driver.sleep(3000); // chờ 3 giây để nhìn thấy trình duyệt
    } catch (error) {
        console.error("Error:", e.message);
    } finally {
        if (driver) {
            await driver.quit();
        }
    }
}

CheckAddRemoveElements();