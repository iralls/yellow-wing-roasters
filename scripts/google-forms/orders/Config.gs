/**
 * Yellow Wing Roasters - Order Management Configuration
 */

var ROASTER_EMAIL = 'orders@yellowwingroasters.com';
var LOGO_IMAGE_FILE_ID = '1q2emovnTHhxcUWRrOuHb1v3ulcL_buY3';
var START_ORDER_ID = 1000;
var GIFT_CODES_SPREADSHEET_ID = '1M0Qw3VZRwMWkPsEI2StmOD9KvhMwG-eeMhNJg8E-sMo';

/**
 * Roaster Admin Security: Salt for server-side SHA-256 verification.
 * Expected hash is stored privately in Apps Script Project Settings -> Script Properties
 * under the key ADMIN_PASSWORD_HASH (never committed to git).
 * Generate new hashes with: node scripts/generate-admin-hash.js
 */
var ADMIN_SALT = 'yellow-wing-roasters-auth-v1';

/**
 * Order Status Notification Definitions
 */
var NOTIFY_STATUSES = [
  'delayed',
  'roasted',
  'ready for pickup',
  'ready to deliver',
  'out for delivery',
  'shipped',
  'delivered',
  'cancelled'
];

var STATUS_CONFIGS = {
  'delayed': {
    badgeClass: 'status-delayed',
    title: 'Order Slightly Delayed',
    message: "We are currently experiencing a brief delay with your order. We appreciate your patience while we get everything dialed in!",
    detailsLabel: 'Reason for Delay',
    subject: function (orderId) { return "Important Update: Order #" + orderId + " is Delayed"; }
  },
  'roasted': {
    badgeClass: 'status-roasted',
    title: 'Roasted',
    message: "Your beans have just dropped from the burner and are beginning to degas. We'll send another update as soon as they are ready for pickup or delivery.",
    detailsLabel: 'Roast Notes',
    subject: function (orderId) { return "Your order is roasted (#" + orderId + ")"; }
  },
  'ready for pickup': {
    badgeClass: 'status-ready',
    title: 'Ready for Pickup!',
    message: "Your coffee is roasted, packaged, and ready for pickup!",
    detailsLabel: 'Pickup Instructions',
    subject: function (orderId) { return "Your Yellow Wing Roasters order is ready for pickup! (#" + orderId + ")"; }
  },
  'ready to deliver': {
    badgeClass: 'status-ready',
    title: 'Out for Hand Delivery!',
    message: "Your coffee is packaged and on its way to your doorstep today!",
    detailsLabel: 'Delivery Instructions',
    subject: function (orderId) { return "Out for Delivery: Your Yellow Wing Roasters order (#" + orderId + ")"; }
  },
  'out for delivery': {
    badgeClass: 'status-ready',
    title: 'Out for Hand Delivery!',
    message: "Your coffee is packaged and on its way to your doorstep today!",
    detailsLabel: 'Delivery Instructions',
    subject: function (orderId) { return "Out for Delivery: Your Yellow Wing Roasters order (#" + orderId + ")"; }
  },
  'shipped': {
    badgeClass: 'status-delivered',
    title: 'Order Shipped!',
    message: "Your coffee has been shipped and is on its way to you!",
    detailsLabel: 'Shipping / Tracking Note',
    subject: function (orderId) { return "Shipped: Your Yellow Wing Roasters order (#" + orderId + ")"; }
  },
  'delivered': {
    badgeClass: 'status-delivered',
    title: 'Order Delivered!',
    message: "Your coffee has been hand delivered. Enjoy your fresh cup, and thank you for supporting small-batch roasting!",
    detailsLabel: 'Delivery Note',
    subject: function (orderId) { return "Delivered: Your Yellow Wing Roasters order (#" + orderId + ")"; }
  },
  'cancelled': {
    badgeClass: 'status-cancelled',
    title: 'Order Cancelled',
    message: "Your order has been cancelled.",
    detailsLabel: 'Cancellation Note',
    subject: function (orderId) { return "Cancelled: Your Yellow Wing Roasters order (#" + orderId + ")"; }
  }
};
