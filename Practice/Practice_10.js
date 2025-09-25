const{Builder,By}=require("selenium-webdriver")
const chrome=require("selenium-webdriver/chrome");
const path=require("path");
async function example10(){
    let service=new chrome.ServiceBuilder("C:\\webdriver\\bin\\chromedriver.exe");
    let driver;
    try{
        driver=await new Builder()
        .forBrowser("chrome")
        .setChromeService(service)
        .build();
        await driver.get("https://the-internet.herokuapp.com/")
        await driver.findElement(By.linkText("Dropdown")).click();
        await driver.sleep(3000);
        let currentUrl=await driver.getCurrentUrl();
        if (currentUrl == "https://the-internet.herokuapp.com/dropdown") {
            console.log("URL is correct");
        } else {
            console.log("URL is incorrect");
        }
        let dropdown=await driver.findElement(By.id("dropdown"));
        await dropdown.findElement(By.xpath("//option[.='Option 1']")).click();
        await driver.sleep(3000);
        let selectedOption=await dropdown.findElement(By.css("option:checked")).getText();
        console.log("Selected option:",selectedOption);
        await driver.sleep(3000);
    } catch (error) {
        console.error("Error:", error.message);
    } finally {
        if (driver) {
            await driver.quit();
        }
    }
}
example10();