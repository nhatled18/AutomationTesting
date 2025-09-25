const{Builder,By}=require("selenium-webdriver");
const chrome=require("selenium-webdriver/chrome");
const path=require("path");
async function example6(){
    let service=new chrome.ServiceBuilder("C:\\webdriver\\bin\\chromedriver.exe");
    let driver;
    try{
        driver=await new Builder()
            .forBrowser("chrome")
            .setChromeService(service)
            .build();
        await driver.get("https://the-internet.herokuapp.com/");
        await driver.findElement(By.linkText("Checkboxes")).click();
        await driver.sleep(3000);
        const currentUrl=await driver.getCurrentUrl();
        if(currentUrl==="https://the-internet.herokuapp.com/checkboxes"){
            console.log("URL is correct!");
        }
        else{
            console.log("URL is incorrect:",currentUrl);
        }
        //checkbox1
        let checkbox1=await driver.findElement(By.xpath("//form[@id='checkboxes']/input[1]"));
        await checkbox1.click();
        if(checkbox1.isSelected()){
            console.log("Checkbox 1 is selected");
        }else{
            console.log("Checkbox 1 is not selected");
        }
        await driver.sleep(3000);
        //checkbox2
        let checkbox2=await driver.findElement(By.xpath("//form[@id='checkboxes']/input[2]"));
        await checkbox2.click();
        if(checkbox2.isSelected()){
            console.log("Checkbox 2 is selected");
        }else{
            console.log("Checkbox 2 is not selected");
        }
        await driver.sleep(3000);
    }catch(error){
        console.error("Error:",error.message);
    }finally{
        if(driver){
            await driver.quit();
        }
    }
}
example6();