const{Builder,By}=require("selenium-webdriver");
const chrome=require("selenium-webdriver/chrome");
const path=require("path");
async function example4(){
    let service=new chrome.ServiceBuilder("C:\\webdriver\\bin\\chromedriver.exe");
    let driver;
    try{
        driver=await new Builder()
            .forBrowser("chrome")
            .setChromeService(service)
            .build();
        await driver.get("https://the-internet.herokuapp.com/");
        await driver.findElement(By.linkText("Broken Images")).click();
        await driver.sleep(3000);
        const currentUrl=await driver.getCurrentUrl();
        if(currentUrl==="https://the-internet.herokuapp.com/broken_images"){
            console.log("URL is correct!");
        }else{
            console.log("URL is incorrect:",currentUrl);
        }
        
    }catch(error){
        console.error("Error:",error.message);
    }finally{
        if(driver){
            await driver.quit();
        }
    }
}
example4();