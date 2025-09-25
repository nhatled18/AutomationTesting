const{Builder,By} = require("selenium-webdriver");    
const chrome=require("selenium-webdriver/chrome");
const path=require("path");
async function example7(){
    let service=new chrome.ServiceBuilder("C:\\webdriver\\bin\\chromedriver.exe");
    let driver;
    try{
        driver=await new Builder().forBrowser("chrome").setChromeService(service).build();
        await driver.get("https://the-internet.herokuapp.com/");
        await driver.findElement(By.linkText("Context Menu")).click();
        await driver.sleep(3000);   
        let currentUrl=await driver.getCurrentUrl();
        if(currentUrl=="https://the-internet.herokuapp.com/context_menu"){
            console.log("URL is correct");
        }else{
            console.log("URL is incorrect");
        }
        let box=await driver.findElement(By.id("hot-spot"));
        await driver.actions({bridge:true}).contextClick(box).perform();
        await driver.sleep(3000);
        let alert=await driver.switchTo().alert();
        let alertText=await alert.getText();
        console.log("Alert text:",alertText);
        await alert.accept();
        await driver.sleep(3000);
    }catch(error){
        console.error("Error:",error.message);
    }finally{
        if(driver){
            await driver.quit();
        }
    }
}
example7();