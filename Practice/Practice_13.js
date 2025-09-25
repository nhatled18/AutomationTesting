const{Builder,By}=require("selenium-webdriver");
const chrome=require("selenium-webdriver/chrome");  
const path=require("path");
async function example11(){
    let service=new chrome.ServiceBuilder("C:\\webdriver\\bin\\chromedriver.exe");
    let driver;
    try{
        driver=await new Builder()
            .forBrowser("chrome")
            .setChromeService(service)
            .build();
        await driver.get("https://the-internet.herokuapp.com/");
        await driver.findElement(By.linkText("Dynamic Loading")).click();
        await driver.sleep(3000);
        const currentUrl=await driver.getCurrentUrl();
        if(currentUrl==="https://the-internet.herokuapp.com/dynamic_loading"){
            console.log("URL is correct!");
        }else{
            console.log("URL is incorrect:",currentUrl);
        }
        await driver.sleep(3000);
        // wait for 2 examples to be visible
        let example1=await driver.findElement(By.linkText("Example 1: Element on page that is hidden")).getText();
        let example2=await driver.findElement(By.linkText("Example 2: Element rendered after the fact")).getText();
        await driver.findElement(By.linkText("Example 1: Element on page that is hidden")).click();
        await driver.sleep(3000);
        // example 1
        const currentUrl1=await driver.getCurrentUrl();
        if(currentUrl1==="https://the-internet.herokuapp.com/dynamic_loading/1"){
            console.log("URL is correct!");
        }else{
            console.log("URL is incorrect:",currentUrl1);
        }
        await driver.findElement(By.xpath("//button[text()='Start']")).click();
        await driver.sleep(7000);
        let helloWorld=await driver.findElement(By.xpath("//h4[text()='Hello World!']")).getText();
        console.log("Message after starting:",helloWorld);
        await driver.sleep(3000);
        await driver.navigate().back();
        await driver.sleep(3000);
        await driver.findElement(By.linkText("Example 2: Element rendered after the fact")).click();
        await driver.sleep(3000);
        const currentUrl2=await driver.getCurrentUrl();
        if(currentUrl2==="https://the-internet.herokuapp.com/dynamic_loading/2"){
            console.log("URL is correct!");
        }else{
            console.log("URL is incorrect:",currentUrl2);
        }
        let startButton=await driver.findElement(By.xpath("//button[text()='Start']"));
        await startButton.click();
        await driver.sleep(7000);
        let helloWorld2=await driver.findElement(By.xpath("//h4[text()='Hello World!']")).getText();
        console.log("Message after starting:",helloWorld2);
    }catch(error){
        console.error("Error:",error.message);
    }finally{
        if(driver){
            await driver.quit();
        }
    }
}
example11();