const fs = require("fs");
const ExcelJS = require("exceljs");

// Đọc kết quả từ Jest JSON report
const jestResult = JSON.parse(fs.readFileSync("jest-result.json", "utf8"));

let testCases = [];
let index = 1;
jestResult.testResults.forEach(suite => {
  suite.assertionResults.forEach(test => {
    testCases.push({
      STT: index++,
      File: suite.name.split("\\").pop().split("/").pop(),
      TestName: test.title,
      Status: test.status,
      Tester: "Lê Duy Minh Nhật"
    });
  });
});

async function exportExcel() {
  const workbook = new ExcelJS.Workbook();
  const sheet = workbook.addWorksheet("TestCases");

  // Header
  sheet.columns = [
    { header: "STT", key: "STT", width: 8 },
    { header: "File", key: "File", width: 30 },
    { header: "Test Name", key: "TestName", width: 50 },
    { header: "Status", key: "Status", width: 15 },
    { header: "Tester Name", key: "Tester", width: 25 }
  ];

  // Style cho header
  sheet.getRow(1).eachCell(cell => {
    cell.fill = {
      type: "pattern",
      pattern: "solid",
      fgColor: { argb: "FFD9D9D9" } // xám nhạt
    };
    cell.font = { bold: true };
    cell.border = {
      top: { style: "thin" },
      left: { style: "thin" },
      bottom: { style: "thin" },
      right: { style: "thin" }
    };
    cell.alignment = { horizontal: "center", vertical: "middle" };
  });

  let passCount = 0, failCount = 0;

  // Dữ liệu
  testCases.forEach(tc => {
    const row = sheet.addRow(tc);

    // Style cho cell status
    if (tc.Status === "passed") {
      passCount++;
      row.getCell("Status").fill = {
        type: "pattern",
        pattern: "solid",
        fgColor: { argb: "FF00FF00" } // xanh lá
      };
    } else {
      failCount++;
      row.getCell("Status").fill = {
        type: "pattern",
        pattern: "solid",
        fgColor: { argb: "FFFF0000" } // đỏ
      };
    }

    // Kẻ border cho cả row
    row.eachCell(cell => {
      cell.border = {
        top: { style: "thin" },
        left: { style: "thin" },
        bottom: { style: "thin" },
        right: { style: "thin" }
      };
    });
  });

  // Summary sheet
  const summary = workbook.addWorksheet("Summary");
  summary.addRow(["Total Test Cases", testCases.length]);
  summary.addRow(["Passed", passCount]);
  summary.addRow(["Failed", failCount]);

  summary.addRow([]);
  summary.addRow(["Status", "Count"]);
  summary.addRow(["Passed", passCount]);
  summary.addRow(["Failed", failCount]);

  const path = "E:/Personal Testing Portfolio/ExcelMadeBySelenium/testcases-colored.xlsx";
  await workbook.xlsx.writeFile(path);
  console.log("✅ Xuất Excel thành công:", path);
}

exportExcel();
