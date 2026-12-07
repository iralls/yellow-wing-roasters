/**
 * Yellow Wing Roasters - Subscription System Configuration
 */

var ROASTER_EMAIL = 'orders@yellowwingroasters.com';
var LOGO_IMAGE_FILE_ID = '1q2emovnTHhxcUWRrOuHb1v3ulcL_buY3';
var START_ORDER_ID = 1000;

/**
 * Roaster Admin Security: Salt for server-side SHA-256 verification.
 * Expected hash is stored privately in Apps Script Project Settings -> Script Properties
 * under the key ADMIN_PASSWORD_HASH (never committed to git).
 * Generate new hashes with: node scripts/generate-admin-hash.js
 */
var ADMIN_SALT = 'yellow-wing-roasters-auth-v1';

/**
 * Subscription Status Notification Definitions
 */
var SUBSCRIPTION_NOTIFY_STATUSES = [
  'active',
  'paused',
  'cancelled'
];

var SUBSCRIPTION_STATUS_CONFIGS = {
  'active': {
    badgeClass: 'status-active',
    title: 'Subscription Active & Resumed',
    message: "Welcome back! Your coffee subscription deliveries are active again and scheduled for our upcoming roast cycle.",
    detailsLabel: 'Subscription Note',
    subject: function (id) { return "Your Yellow Wing Roasters Subscription is Active (#" + id + ")"; }
  },
  'paused': {
    badgeClass: 'status-paused',
    title: 'Subscription Paused',
    message: "Your subscription deliveries have been temporarily paused. We've saved your roast preferences, and you can resume anytime with one click.",
    detailsLabel: 'Pause Note',
    subject: function (id) { return "Your Yellow Wing Roasters Subscription is Paused (#" + id + ")"; }
  },
  'cancelled': {
    badgeClass: 'status-cancelled',
    title: 'Subscription Cancelled',
    message: "Your coffee subscription has been cancelled as requested. Thank you for supporting small-batch roasting—you are always welcome back in the flock!",
    detailsLabel: 'Cancellation Note',
    subject: function (id) { return "Your Yellow Wing Roasters Subscription has been Cancelled (#" + id + ")"; }
  }
};
