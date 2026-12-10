/**
 * Yellow Wing Roasters - Order Form Submissions & Spreadsheet Triggers
 */

/**
 * Triggered automatically on Google Form submission into the Orders response sheet.
 * Assigns sequential Order ID, secure Manage Token, initial "Received" status, and emails confirmation.
 */
function onFormSubmit(e) {
  if (!e || !e.range) {
    throw new Error("onFormSubmit: Missing event object or range. Ensure this is invoked via an onFormSubmit trigger.");
  }

  var sheet = SpreadsheetApp.getActiveSheet();
  var row = e.range.getRow();
  var lastColumn = Math.max(1, sheet.getLastColumn());
  var headers = sheet.getRange(1, 1, 1, lastColumn).getValues()[0];

  var orderIdCol = requireColumnIndex(headers, ["Order ID", "Order #", "Order Number", "orderId"], "onFormSubmit") + 1;
  var manageTokenCol = requireColumnIndex(headers, ["Manage Token", "Token", "Secret Token", "manageToken"], "onFormSubmit") + 1;
  var statusCol = requireColumnIndex(headers, ["Status", "Order Status"], "onFormSubmit") + 1;
  var statusDetailsCol = findColumnIndex(headers, ["Status Details", "Notes / Details", "Status Note", "Status Message"]) + 1;

  // 1. Retrieve or calculate sequential Order ID (max existing + 1 so deleted rows never cause duplicates)
  var existingOrderId = sheet.getRange(row, orderIdCol).getValue();
  var orderId = existingOrderId ? existingOrderId.toString().trim() : "";
  if (!orderId) {
    var maxId = START_ORDER_ID;
    var lastRow = sheet.getLastRow();
    if (lastRow > 1) {
      var idValues = sheet.getRange(2, orderIdCol, lastRow - 1, 1).getValues();
      for (var i = 0; i < idValues.length; i++) {
        var parsed = parseInt(idValues[i][0], 10);
        if (!isNaN(parsed) && parsed > maxId) {
          maxId = parsed;
        }
      }
    }
    orderId = (maxId + 1).toString();
    sheet.getRange(row, orderIdCol).setValue(orderId);
  }

  // 2. Generate and set secure Manage Token
  var manageToken = generateSecureToken();
  sheet.getRange(row, manageTokenCol).setValue(manageToken);

  // 3. Set default initial Status to "Received"
  var currentStatus = sheet.getRange(row, statusCol).getValue();
  if (!currentStatus) {
    sheet.getRange(row, statusCol).setValue("Received");
  }

  // 4. Initialize Status Details
  if (statusDetailsCol > 0 && !sheet.getRange(row, statusDetailsCol).getValue()) {
    sheet.getRange(row, statusDetailsCol).setValue("");
  }

  // 5. Extract and strictly require submission values
  var customerEmail = requireField(e.namedValues, ["Email", "Email Address"], "onFormSubmit");
  var items = requireField(e.namedValues, ["Items", "Order Items", "Item"], "onFormSubmit");
  var cost = requireField(e.namedValues, ["Total", "Price", "Cost", "Order Total"], "onFormSubmit");
  var deliveryMethod = getField(e.namedValues, ["Delivery Method", "Delivery"]) || "Pickup";
  var notes = getField(e.namedValues, ["Notes", "Special Instructions", "Order Notes"]) || "";
  var discountMatch = notes.match(/\[DISCOUNT:\s*([^\]]+)\]/i);
  var discount = discountMatch ? discountMatch[1].trim() : "";

  if (discount) {
    try {
      deductGiftCardBalance(discount);
    } catch (giftErr) {
      console.error("Failed to deduct gift card balance for Order #" + orderId + ": " + giftErr.message);
    }
  }

  console.log("Order placed: #" + orderId + " by " + customerEmail + " (" + cost + ") with token " + manageToken);

  // 6. Send Confirmation Email with Magic Link
  sendOrderConfirmationEmail({
    orderId: orderId,
    manageToken: manageToken,
    customerEmail: customerEmail,
    items: items,
    cost: cost,
    deliveryMethod: deliveryMethod,
    discount: discount
  });
}

/**
 * Deducts the applied gift card amount from ActiveCodes in the Digital Gift Cards spreadsheet.
 * Only acts on GIFT-... codes with a positive flat dollar amount; promo codes are ignored.
 */
function deductGiftCardBalance(discountStr) {
  var match = discountStr.match(/^(GIFT-[A-Z0-9-]+)\s*\(-\$([0-9]+(?:\.[0-9]{1,2})?)\)$/i);
  if (!match) return;

  var code = match[1].toUpperCase();
  var amount = parseFloat(match[2]);
  if (!isFinite(amount) || amount <= 0) return;

  var giftSpreadsheet = SpreadsheetApp.openById(GIFT_CODES_SPREADSHEET_ID);
  var giftSheet = giftSpreadsheet.getSheetByName("ActiveCodes") || giftSpreadsheet.getActiveSheet();
  var headers = giftSheet.getRange(1, 1, 1, giftSheet.getLastColumn()).getValues()[0];

  var codeIndex = requireColumnIndex(headers, ["code", "gift code", "gift card code"], "deductGiftCardBalance");
  var valueIndex = requireColumnIndex(headers, ["value", "amount", "balance"], "deductGiftCardBalance");
  var typeIndex = findColumnIndex(headers, ["type", "discount type"]);

  var data = giftSheet.getDataRange().getValues();
  for (var i = 1; i < data.length; i++) {
    var rowCode = String(data[i][codeIndex]).trim().toUpperCase();
    if (rowCode === code) {
      var type = (typeIndex !== -1 && typeIndex < data[i].length)
        ? String(data[i][typeIndex]).trim().toLowerCase()
        : "flat";
      if (type !== "flat") return;

      var currentVal = parseFloat(data[i][valueIndex]) || 0;
      var newVal = Math.max(0, currentVal - amount);
      giftSheet.getRange(i + 1, valueIndex + 1).setValue(newVal);
      console.log("Deducted $" + amount.toFixed(2) + " from gift card " + code + " (remaining: $" + newVal.toFixed(2) + ")");
      return;
    }
  }
  console.warn("deductGiftCardBalance: Gift card code not found in ActiveCodes: " + code);
}

/**
 * Creates custom spreadsheet menu on open.
 */
function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu('Yellow Wing Roasters')
    .addItem('Resend Status Email for Selected Row', 'menuSendSelectedRowStatusEmail')
    .addItem('Preview Order Confirmation Email', 'menuPreviewOrderConfirmation')
    .addToUi();
}

/**
 * Empty onEdit trigger (direct edits do not dispatch emails without menu confirmation).
 */
function onEdit(e) {
  // Silent by design. Use custom menu item to dispatch status updates manually.
}

/**
 * Custom UI action: Resends status update email for the selected row.
 */
function menuSendSelectedRowStatusEmail() {
  var sheet = SpreadsheetApp.getActiveSheet();
  var row = sheet.getActiveCell().getRow();
  if (row <= 1) {
    SpreadsheetApp.getUi().alert("Please select an order row below the header row.");
    return;
  }

  var headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
  var statusCol = requireColumnIndex(headers, ["Status", "Order Status"], "menuAction") + 1;
  var emailCol = requireColumnIndex(headers, ["Email", "Email Address"], "menuAction") + 1;
  var orderIdCol = requireColumnIndex(headers, ["Order ID", "Order #", "Order Number", "orderId"], "menuAction") + 1;

  var currentStatus = sheet.getRange(row, statusCol).getValue().toString().trim() || "Received";
  var customerEmail = sheet.getRange(row, emailCol).getValue().toString().trim();
  var orderId = sheet.getRange(row, orderIdCol).getValue().toString().trim() || (START_ORDER_ID + row - 1);

  var ui = SpreadsheetApp.getUi();
  var response = ui.alert(
    "Resend Status Update Email",
    "Manually resend status notification (" + currentStatus + ") to " + customerEmail + " for Order #" + orderId + "?",
    ui.ButtonSet.YES_NO
  );

  if (response === ui.Button.YES) {
    sendStatusEmailForRow(sheet, row);
    ui.alert("Status email successfully sent to " + customerEmail + "!");
  }
}

/**
 * Custom UI action: Displays HTML preview modal dialog for order confirmation email.
 */
function menuPreviewOrderConfirmation() {
  var html = HtmlService.createTemplateFromFile('order-confirmation-template');
  html.orderId = 1001;
  html.manageToken = "mocktoken12345";
  html.customerEmail = "customer@example.com";
  html.items = "1x Early Bird 12oz (Grind: Whole Bean), 1x Feather Soot 2lb (Grind: Drip)";
  html.cost = "$42.00";
  html.deliveryMethod = "Pickup";
  SpreadsheetApp.getUi().showModalDialog(html.evaluate().setWidth(600).setHeight(600), "Preview Confirmation Email");
}
