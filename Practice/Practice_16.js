const { Builder, By } = require("selenium-webdriver");
const chrome = require("selenium-webdriver/chrome");
const path = require("path");

async function example16() {
    let service = new chrome.ServiceBuilder("C:\\webdriver\\bin\\chromedriver.exe");
    let driver;
    try {
        driver = await new Builder()
            .forBrowser("chrome")
            .setChromeService(service)
            .build();
        await driver.get("https://the-internet.herokuapp.com/");
        await driver.findElement(By.linkText("File Download")).click();
        await driver.sleep(3000);

        // Lấy tất cả link file trên trang
        let fileLinks = await driver.findElements(By.css("#content a"));
        let countTxt = 0;
        let countPng = 0;
        let countJpg = 0;
        let countJpeg = 0;
        let countJson = 0;
        let countZip = 0;
        let countPdf = 0;
        let countJfif = 0;

        for (let fileLink of fileLinks) {
            let fileUrl = await fileLink.getAttribute("href");
            let fileName = path.basename(fileUrl);

            if (fileName.match(/\.txt$/i)) {
                countTxt++;
                let downloadPath = path.join(__dirname, "downloads", fileName);
                await fileLink.click();
                console.log(`File TXT ${fileName} has been downloaded to ${downloadPath}`);
                await driver.sleep(3000);
            } else if (fileName.match(/\.png$/i)) {
                countPng++;
                let downloadPath = path.join(__dirname, "downloads", fileName);
                await fileLink.click();
                console.log(`File PNG ${fileName} has been downloaded to ${downloadPath}`);
                await driver.sleep(3000);
            } else if (fileName.match(/\.jpg$/i)) {
                countJpg++;
                let downloadPath = path.join(__dirname, "downloads", fileName);
                await fileLink.click();
                console.log(`File JPG ${fileName} has been downloaded to ${downloadPath}`);
                await driver.sleep(3000);
            } else if (fileName.match(/\.jpeg$/i)) {
                countJpeg++;
                let downloadPath = path.join(__dirname, "downloads", fileName);
                await fileLink.click();
                console.log(`File JPEG ${fileName} has been downloaded to ${downloadPath}`);
                await driver.sleep(3000);
            } else if (fileName.match(/\.json$/i)) {
                countJson++;
                let downloadPath = path.join(__dirname, "downloads", fileName);
                await fileLink.click();
                console.log(`File JSON ${fileName} has been downloaded to ${downloadPath}`);
                await driver.sleep(3000);
            } else if (fileName.match(/\.pdf$/i)) {
                countPdf++;
                let downloadPath = path.join(__dirname, "downloads", fileName);
                await fileLink.click();
                console.log(`File PDF ${fileName} has been downloaded to ${downloadPath}`);
                await driver.sleep(3000);
            } else if (fileName.match(/\.jfif$/i)) {
                countJfif++;
                let downloadPath = path.join(__dirname, "downloads", fileName);
                await fileLink.click();
                console.log(`File JFIF ${fileName} has been downloaded to ${downloadPath}`);
                await driver.sleep(3000);
            } else if (fileName.match(/\.zip$/i)) {
                countZip++;
                let downloadPath = path.join(__dirname, "downloads", fileName);
                await fileLink.click();
                console.log(`File ZIP ${fileName} has been downloaded to ${downloadPath}`);
                await driver.sleep(3000);
            }
        }

        console.log(`Tổng số file TXT đã download: ${countTxt}`);
        console.log(`Tổng số file PNG đã download: ${countPng}`);
        console.log(`Tổng số file JPG đã download: ${countJpg}`);
        console.log(`Tổng số file JPEG đã download: ${countJpeg}`);
        console.log(`Tổng số file JSON đã download: ${countJson}`);
        console.log(`Tổng số file PDF đã download: ${countPdf}`);
        console.log(`Tổng số file JFIF đã download: ${countJfif}`);
        console.log(`Tổng số file ZIP đã download: ${countZip}`);

    } catch (error) {
        console.error("Error:", error.message);
    } finally {
        if (driver) {
            await driver.quit();
        }
    }
}
example16();