const { Builder, By } = require("selenium-webdriver");
const chrome = require("selenium-webdriver/chrome");

const DRIVER_PATH = "C:\\webdriver\\bin\\chromedriver.exe";
const BASE_URL = "https://www.w3schools.com/";

// Map tên menu -> keyword trong URL
const keywordMap = {
  "HTML": "html",
  "CSS": "css",
  "JAVASCRIPT": "js",
  "SQL": "sql",
  "PYTHON": "python",
  "JAVA": "java",
  "PHP": "php",
  "HOW TO": "howto",
  "W3.CSS": "w3css",
  "C": "c",
  "C++": "cpp",
  "C#": "cs",
  "BOOTSTRAP": "bootstrap",
  "REACT": "react",
  "MYSQL": "mysql",
  "JQUERY": "jquery",
  "EXCEL": "excel",
  "XML": "xml",
  "DJANGO": "django",
  "NUMPY": "numpy",
  "PANDAS": "pandas",
  "NODEJS": "nodejs",
  "DSA": "dsa"
};

async function buildDriver() {
  let service = new chrome.ServiceBuilder(DRIVER_PATH);
  let driver = await new Builder()
    .forBrowser("chrome")
    .setChromeService(service)
    .build();
  return driver;
}

async function CheckSubTopNav(driver) {
  await driver.sleep(2000);

  let SubTop = await driver.findElement(By.xpath('//*[@id="subtopnav"]'));

  // Lấy toàn bộ menu items trong subtopnav
  let menuItems = await SubTop.findElements(By.tagName("a"));
  console.log(`🔎 Tìm thấy ${menuItems.length} menu items`);

  for (let i = 0; i < menuItems.length; i++) {
    const text = (await menuItems[i].getText()).trim();
    if (!text) continue; // bỏ qua link rỗng

    console.log(`\n👉 Kiểm tra menu: "${text}"`);

    // Scroll element vào vùng nhìn thấy
    await driver.executeScript("arguments[0].scrollIntoView(true);", menuItems[i]);
    await driver.sleep(500); // đợi tí cho mượt
    await menuItems[i].click();

    // Lấy URL sau khi click
    let currentUrl = await driver.getCurrentUrl();
    console.log(`URL: ${currentUrl}`);

    // Mapping keyword
    const expectedKeyword = keywordMap[text.toUpperCase()] || text.toLowerCase();

    if (currentUrl.toLowerCase().includes(expectedKeyword)) {
      console.log(`✅ URL chứa "${expectedKeyword}"`);
    } else {
      console.log(`❌ URL KHÔNG chứa "${expectedKeyword}"`);
    }

    // Quay lại homepage để test menu khác
    await driver.get(BASE_URL);
    SubTop = await driver.findElement(By.xpath('//*[@id="subtopnav"]'));
    menuItems = await SubTop.findElements(By.tagName("a"));
  }
}

// Run test
async function runTest() {
  let driver = await buildDriver();
  try {
    await driver.get(BASE_URL);
    await CheckSubTopNav(driver);
  } catch (error) {
    console.error("Error:", error.message);
  } finally {
    if (driver) {
      await driver.quit();
    }
  }
}

runTest();

