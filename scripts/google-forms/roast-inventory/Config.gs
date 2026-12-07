/**
 * Yellow Wing Roasters - Roast & Green Bean Inventory Configuration
 */

/**
 * Roaster Admin Security: Salt for server-side SHA-256 verification.
 * Expected hash is stored privately in Apps Script Project Settings -> Script Properties
 * under the key ADMIN_PASSWORD_HASH (never committed to git).
 * Generate new hashes with: node scripts/generate-admin-hash.js
 */
var ADMIN_SALT = 'yellow-wing-roasters-auth-v1';

/**
 * Spreadsheet Tab Names
 * - GreenBeanOrders, RoastLogs, BlendPackagingLog: Data tables
 * - GreenBeans, Totals: Formula-driven view tabs
 */
var SHEET_GREEN_BEANS = 'GreenBeans';
var SHEET_GREEN_BEAN_ORDERS = 'GreenBeanOrders';
var SHEET_ROAST_LOGS = 'RoastLogs';
var SHEET_BLEND_PACKAGING = 'BlendPackagingLog';
var SHEET_TOTALS = 'Totals';

/**
 * Internal Auto-Generated ID Prefixes & Starting Numbers
 */
var PREFIX_ORDER = 'GBO-';
var START_ORDER_NUM = 1001;

var PREFIX_ROAST = 'RST-';
var START_ROAST_NUM = 2001;

var PREFIX_PACKAGING = 'PKG-';
var START_PACKAGING_NUM = 3001;
