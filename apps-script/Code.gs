const SHEET_NAME = "Status";
const PIN = "1102"; // ĐỔI PIN TẠI ĐÂY

function json(data) {
  return ContentService
    .createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}

function getSheet() {
  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = spreadsheet.getSheetByName(SHEET_NAME);

  if (!sheet) {
    sheet = spreadsheet.insertSheet(SHEET_NAME);
  }

  if (sheet.getLastRow() === 0) {
    sheet.appendRow(["LastCheckIn", "Device", "Note"]);
  }

  return sheet;
}

function doGet(e) {
  try {
    const action = String(e.parameter.action || "");
    const sheet = getSheet();

    if (action === "status") {
      const lastCheckIn = sheet.getRange("A2").getValue();

      return json({
        success: true,
        lastCheckIn: lastCheckIn || null
      });
    }

    if (action === "checkin") {
      if (String(e.parameter.pin || "") !== PIN) {
        return json({
          success: false,
          message: "Wrong PIN"
        });
      }

      const now = new Date();
      const device = String(e.parameter.device || "Web").slice(0, 180);

      sheet.getRange("A2").setValue(now);
      sheet.getRange("B2").setValue(device);
      sheet.getRange("C2").setValue("Manual check-in");

      // Lưu lịch sử từ dòng 5 trở đi.
      if (sheet.getRange("A4").getValue() !== "History") {
        sheet.getRange("A4:C4").setValues([["History", "Device", "Note"]]);
      }
      sheet.insertRowBefore(5);
      sheet.getRange("A5:C5").setValues([[now, device, "Manual check-in"]]);

      return json({
        success: true,
        lastCheckIn: now
      });
    }

    return json({
      success: false,
      message: "Invalid action"
    });
  } catch (error) {
    return json({
      success: false,
      message: error.message
    });
  }
}
