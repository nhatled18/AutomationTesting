const { Builder, By, Key, until} = require("selenium-webdriver");
const chrome = require("selenium-webdriver/chrome");

async function checkAbTesting() {
    // Đảm bảo đường dẫn chromedriver.exe là đúng và đã tải phiên bản phù hợp với Chrome
    let service = new chrome.ServiceBuilder("C:\\webdriver\\bin\\chromedriver.exe");

    let driver = await new Builder()
        .forBrowser("chrome")
        .setChromeService(service)
        .build();

    try {
        await driver.get("https://the-internet.herokuapp.com/");
        await driver.findElement(By.linkText("A/B Testing")).click();
        await driver.sleep(30000); // chờ 3 giây để nhìn thấy trình duyệt
    } finally {
        await driver.quit();
    }
}

checkAbTesting();
