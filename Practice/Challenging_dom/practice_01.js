const{Builder,By}=require("selenium-webdriver");  
const chrome=require("selenium-webdriver/chrome");
const path=require("path");
const { get } = require("http");
async function example1(){
    let service=new chrome.ServiceBuilder("C:\\webdriver\\bin\\chromedriver.exe");
    let driver;
    try{
        driver=await new Builder()
            .forBrowser("chrome")
            .setChromeService(service)
            .build();
        await driver.get("https://the-internet.herokuapp.com/");
        await driver.findElement(By.linkText("Challenging DOM")).click();
        await driver.sleep(3000);
        const currentUrl=await driver.getCurrentUrl();
        if(currentUrl==="https://the-internet.herokuapp.com/challenging_dom"){
            console.log("URL is correct!");
        }else{
            console.log("URL is incorrect:",currentUrl);
        }
        //bar
        await driver.sleep(3000); // chờ 3 giây để nhìn thấy trình duyệt
        await driver.findElement(By.xpath("//a[@class='button']")).click();
        await driver.sleep(3000); // chờ 3 giây để nhìn thấy trình duyệt
        console.log("Button is clicked");
        //bar
        await driver.findElement(By.xpath("//a[@class='button alert']")).click();
        await driver.sleep(3000); // chờ 3 giây để nhìn thấy trình duyệt
        console.log("Button is clicked");
      
        //baz
        await driver.findElement(By.xpath("//a[@class='button success']")).click();
        await driver.sleep(3000); // chờ 3 giây để nhìn thấy trình duyệt
        console.log("Button is clicked");

    //edit 
    let element = await driver.findElement(By.xpath("//tbody/tr[1]/td[7]/a[1]"));
    await element.click();
    const getcurrentUrl = await driver.getCurrentUrl();
    if (getcurrentUrl === "https://the-internet.herokuapp.com/challenging_dom#edit") {
        console.log("clicked successfully");
    } else {
        console.log("not clicked");
    }
    //delete
    let element1 = await driver.findElement(By.xpath("//tbody/tr[1]/td[7]/a[2]"));
    await element1.click();
    const getcurrentUrl1 = await driver.getCurrentUrl();
    if (getcurrentUrl1 === "https://the-internet.herokuapp.com/challenging_dom#delete") {
        console.log("clicked successfully");
    } else {
        console.log("not clicked");
    }
    } catch (error) {
        console.error("Error:", error.message);
    } finally {
        if (driver) {
            await driver.quit();
        }
    }
}
example1();
