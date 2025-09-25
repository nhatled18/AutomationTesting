const{Builder,By,Key,util}=require("selenium-webdriver");
const chrome=require("selenium-webdriver/chrome");
const path=require("path");
async function CheckSearchLesson(){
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
    let searchBox = await driver.findElement(By.id("search2"));
    await searchBox.sendKeys("HTML", Key.RETURN);
    console.log("Search for 'HTML' completed.");
    await driver.sleep(3000);
    }catch(error){
        console.error("Error:",error.message);
    }finally{
        if(driver){
            await driver.quit();
        }
    }
}
CheckSearchLesson();