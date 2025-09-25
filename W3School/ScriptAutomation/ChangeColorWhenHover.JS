// This project is dedicated as a small token of gratitude to W3Schools

const{Builder,By,Key,until}=require("selenium-webdriver");
const chrome=require("selenium-webdriver/chrome");
const path=require("path");
async function CheckChangeColorWhenHover(){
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
    let element = await driver.findElement(By.css('#main > div.ws-black.w3-center.herosection > div > h4 > a'));
    let initialColor = await element.getCssValue("color");
    console.log("Initial color:", initialColor);
    const actions = driver.actions({async: true});
    await actions.move({origin: element}).perform();
    await driver.sleep(2000);
    let hoverColor = await element.getCssValue("color");
    console.log("color when hover:", hoverColor);
    if(initialColor !== hoverColor){
        console.log("Color changes on hover.");
    }else{
        console.log("Color does not change on hover.");
    }
    }catch(error){
        console.error("Error:",error.message);
    }finally{
        if(driver){
            await driver.quit();
        }
    }
}
CheckChangeColorWhenHover();