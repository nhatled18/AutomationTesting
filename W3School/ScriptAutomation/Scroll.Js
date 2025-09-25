const{Builder,By,Key,util}=require("selenium-webdriver");
const chrome=require("selenium-webdriver/chrome");
const path=require("path");
async function CheckScroll(){
    let service=new chrome.ServiceBuilder("C:\\webdriver\\bin\\chromedriver.exe");
    let driver;
    try{
        driver=await new Builder()
            .forBrowser("chrome")
            .setChromeService(service)
            .build();
        await driver.get("https://www.w3schools.com/");
        let currentUrl=await driver.getCurrentUrl();
        if(currentUrl==="https://www.w3schools.com/"){
            console.log("URL is correct!");
        }else{
            console.log("URL is incorrect:",currentUrl);
        }
        let element = await driver.findElement(By.css("#main > div.w3-row.w3-padding-32.ws-light-green > div > div.w3-col.l6.w3-center > h1"));
        await driver.executeScript("arguments[0].scrollIntoView();", element);
        await driver.sleep(2000);
        let isInView = await driver.executeScript("return arguments[0].getBoundingClientRect().top < window.innerHeight && arguments[0].getBoundingClientRect().bottom > 0;", element);
        if(isInView){
            console.log("Element is in view.");
        }else{
            console.log("Element is not in view.");
        }
    }catch(error){
        console.error("Error:",error.message);
    }finally{
        if(driver){
            await driver.quit();
        }
    }
}
CheckScroll();