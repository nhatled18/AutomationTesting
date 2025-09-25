const { Builder, By, until } = require("selenium-webdriver");
const chrome = require("selenium-webdriver/chrome");

jest.setTimeout(30000); // Tổng timeout cho 1 lần test

let driver;

beforeAll(async () => {
  driver = await new Builder()
    .forBrowser("chrome")
    .setChromeOptions(new chrome.Options())
    .build();

  await driver.get("https://www.w3schools.com/");
  await driver.wait(until.elementLocated(By.id("subtopnav")), 15000);
});

afterAll(async () => {
  if (driver) await driver.quit();
});

const menuItems = {
  "HTML": "html", "CSS": "css", "JAVASCRIPT": "js", "SQL": "sql", "PYTHON": "python",
  "JAVA": "java", "PHP": "php", "HOW TO": "howto", "W3.CSS": "w3css", "C": "c",
  "C++": "cpp", "C#": "cs", "BOOTSTRAP": "bootstrap", "REACT": "react", "MYSQL": "mysql",
  "JQUERY": "jquery", "EXCEL": "excel", "XML": "xml", "DJANGO": "django", "NUMPY": "numpy",
  "PANDAS": "pandas", "NODEJS": "nodejs", "DSA": "dsa"
};

// Retry helper
async function retry(fn, retries = 3, delay = 1000) {
  for (let i = 0; i < retries; i++) {
    try {
      return await fn();
    } catch (err) {
      if (i === retries - 1) throw err;
      console.log(`🔁 Retry ${i + 1} due to: ${err.message}`);
      await driver.sleep(delay);
    }
  }
}

describe("Random SubTopNav Navigation with Retry", () => {
  test("Click a random menu item and verify URL", async () => {
    const entries = Object.entries(menuItems);
    const randomIndex = Math.floor(Math.random() * entries.length);
    const [text, urlPart] = entries[randomIndex];

    console.log(`🎲 Randomly selected: "${text}"`);

    await retry(async () => {
      const subMenu = await driver.findElement(By.id("subtopnav"));
      const button = await subMenu.findElement(By.xpath(`.//a[normalize-space()='${text}']`));

      await driver.executeScript("arguments[0].scrollIntoView(true);", button);
      await driver.sleep(300);
      await button.click();
    });

    await retry(async () => {
      await driver.wait(until.urlContains(urlPart), 10000);
      const currentUrl = await driver.getCurrentUrl();
      console.log(`✅ Clicked "${text}" → ${currentUrl}`);
      expect(currentUrl.toLowerCase()).toContain(urlPart);
    });
  });
});
