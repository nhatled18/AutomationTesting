const{Builder,By}=require("selenium-webdriver")
const chrome=require("selenium-webdriver/chrome");
const path=require("path");
async function example20(){
    let service=new chrome.ServiceBuilder("C:\\webdriver\\bin\\chromedriver.exe");
    let driver;
    try{
        driver=await new Builder()
            .forBrowser("chrome")
            .setChromeService(service)
            .build();
        await driver.get("https://the-internet.herokuapp.com/");
        await driver.findElement(By.linkText("Form Authentication")).click();
        await driver.sleep(3000);
        let currentUrl=await driver.getCurrentUrl();
        if(currentUrl==="https://the-internet.herokuapp.com/login"){
            console.log("URL is correct!");
        }else{
            console.log("URL is incorrect:",currentUrl);
        }
        // Nhập username và password
        await driver.findElement(By.id("username")).sendKeys("tomsmith");
        await driver.findElement(By.id("password")).sendKeys("SuperSecretPassword!");
        await driver.sleep(2000);
        // Click login button
        await driver.findElement(By.css("button[type='submit']")).click();
        await driver.sleep(3000);   
        // Kiểm tra login thành công
        let successMessage=await driver.findElement(By.id("flash"));
        let isDisplayed=await successMessage.isDisplayed();
        if(isDisplayed){
            console.log("Login successful!");
        }else{
            console.log("Login failed!");
        }
        await driver.sleep(2000);
        // Logout
        await driver.findElement(By.css(".icon-2x.icon-signout")).click();
        await driver.sleep(2000);
        // Kiểm tra logout thành công
        let logoutMessage=await driver.findElement(By.id("flash"));
        isDisplayed=await logoutMessage.isDisplayed();
        if(isDisplayed){
            console.log("Logout successful!");
        }else{
            console.log("Logout failed!");
        }
    }catch(error){
        console.error("Error:",error.message);
    }finally{
        if(driver){
            await driver.quit();
        }
    }
}

example20();