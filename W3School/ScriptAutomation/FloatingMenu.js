const{Builder,By,Key,util}=require("selenium-webdriver");
const chrome=require("selenium-webdriver/chrome");
const path=require("path");
async function CheckFloatingMenu(){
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
    let floatingMenu = await driver.findElement(By.css("div.topnavcontainer"));
    let isDisplayed=await floatingMenu.isDisplayed();
    await driver.sleep(2000);
    await driver.executeScript("window.scrollTo(0, document.body.scrollHeight);");
    await driver.sleep(2000);
    if(isDisplayed){
        console.log("Floating menu is displayed");
    }else{
        console.log("Floating menu is not displayed");
    }
    }catch(error){
        console.error("Error:",error.message);
    }finally{
        if(driver){
            await driver.quit();
        }
    }
}
CheckFloatingMenu();
