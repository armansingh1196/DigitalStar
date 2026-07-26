/**
 * Google Apps Script for Digital Star Session 2
 * 
 * SETUP INSTRUCTIONS:
 * 1. Create a new Google Sheet with two tabs: "Tickets" and "Sponsors"
 * 2. In the "Tickets" tab, add headers in Row 1:
 *    Timestamp | Name | Email | Phone | Payment Method | Screenshot Link | Status
 * 3. In the "Sponsors" tab, add headers in Row 1:
 *    Timestamp | Company Name | Contact Person | Email | Phone | Package | Status
 * 4. Go to Extensions > Apps Script
 * 5. Paste this entire script
 * 6. Click Deploy > New Deployment
 * 7. Select "Web app"
 * 8. Set "Execute as" to "Me"
 * 9. Set "Who has access" to "Anyone"
 * 10. Click Deploy and copy the Web App URL
 * 11. Add the URL to your .env.local as GOOGLE_SCRIPT_URL
 */

function doPost(e) {
  try {
    var data = JSON.parse(e.postData.contents);
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    
    if (data.type === "ticket") {
      return handleTicket(ss, data);
    } else if (data.type === "sponsor") {
      return handleSponsor(ss, data);
    }
    
    return ContentService
      .createTextOutput(JSON.stringify({ success: false, error: "Unknown type" }))
      .setMimeType(ContentService.MimeType.JSON);
      
  } catch (error) {
    return ContentService
      .createTextOutput(JSON.stringify({ success: false, error: error.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function handleTicket(ss, data) {
  var sheet = ss.getSheetByName("Tickets");
  
  if (!sheet) {
    sheet = ss.insertSheet("Tickets");
    sheet.appendRow(["Timestamp", "Name", "Email", "Phone", "Payment Method", "Screenshot Link", "Status"]);
  }
  
  var screenshotLink = "";
  
  // If screenshot base64 data is provided, save it to Google Drive
  if (data.screenshot && data.screenshotName) {
    try {
      var folder = getOrCreateFolder("Digital Star - Payment Screenshots");
      var blob = Utilities.newBlob(
        Utilities.base64Decode(data.screenshot),
        data.screenshotMime || "image/png",
        data.screenshotName
      );
      var file = folder.createFile(blob);
      file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
      screenshotLink = file.getUrl();
    } catch (e) {
      screenshotLink = "Upload failed: " + e.toString();
    }
  }
  
  sheet.appendRow([
    new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }),
    data.name || "",
    data.email || "",
    data.phone || "",
    data.paymentMethod || "UPI",
    screenshotLink,
    "Pending Verification"
  ]);
  
  return ContentService
    .createTextOutput(JSON.stringify({ success: true, message: "Ticket registration saved" }))
    .setMimeType(ContentService.MimeType.JSON);
}

function handleSponsor(ss, data) {
  var sheet = ss.getSheetByName("Sponsors");
  
  if (!sheet) {
    sheet = ss.insertSheet("Sponsors");
    sheet.appendRow(["Timestamp", "Company Name", "Contact Person", "Email", "Phone", "Package", "Status"]);
  }
  
  sheet.appendRow([
    new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }),
    data.companyName || "",
    data.contactPerson || "",
    data.email || "",
    data.phone || "",
    data.package || "Not selected",
    "New Enquiry"
  ]);
  
  return ContentService
    .createTextOutput(JSON.stringify({ success: true, message: "Sponsor enquiry saved" }))
    .setMimeType(ContentService.MimeType.JSON);
}

function getOrCreateFolder(folderName) {
  var folders = DriveApp.getFoldersByName(folderName);
  if (folders.hasNext()) {
    return folders.next();
  }
  return DriveApp.createFolder(folderName);
}

// Test function — run this manually to verify the sheet connection
function testSetup() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  Logger.log("Connected to: " + ss.getName());
  Logger.log("Sheets: " + ss.getSheets().map(function(s) { return s.getName(); }).join(", "));
}
