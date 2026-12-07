/**
 * Yellow Wing Roasters - Digital Gift Cards & Discounts Configuration
 */

var GENERAL_DISCOUNTS_SPREADSHEET_ID = "1JHf2Qwtn3FcKVbynd_FqhUx2jVnNE5be_CrAjE8-9QE";
var LOGO_IMAGE_FILE_ID = '1q2emovnTHhxcUWRrOuHb1v3ulcL_buY3';
var ROASTER_EMAIL = 'orders@yellowwingroasters.com';

/**
 * Roaster Admin Security: Salt for server-side SHA-256 verification.
 * Expected hash is stored privately in Apps Script Project Settings -> Script Properties
 * under the key ADMIN_PASSWORD_HASH (never committed to git).
 * Generate new hashes with: node scripts/generate-admin-hash.js
 */
var ADMIN_SALT = 'yellow-wing-roasters-auth-v1';
