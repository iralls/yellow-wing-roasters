/**
 * Yellow Wing Roasters - Digital Gift Cards & Discounts Security & Auth
 */

/**
 * Computes salted SHA-256 hash for roaster admin key verification.
 */
function computeAdminHash(key) {
  var input = ADMIN_SALT + key.toString().trim();
  var rawBytes = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, input, Utilities.Charset.UTF_8);
  var hex = "";
  for (var i = 0; i < rawBytes.length; i++) {
    var b = rawBytes[i];
    if (b < 0) b += 256;
    var bHex = b.toString(16);
    if (bHex.length === 1) bHex = "0" + bHex;
    hex += bHex;
  }
  return hex;
}

/**
 * Constant-time string comparison to avoid timing leaks.
 */
function timingSafeEqual(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string' || a.length !== b.length) {
    return false;
  }
  var diff = 0;
  for (var i = 0; i < a.length; i++) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diff === 0;
}

/**
 * Validates a provided plaintext admin passcode against ADMIN_PASSWORD_HASH
 * stored privately in Apps Script Script Properties. Fails closed if unset.
 */
function isValidAdminKey(providedKey) {
  if (!providedKey) return false;
  var expectedHash = PropertiesService.getScriptProperties().getProperty('ADMIN_PASSWORD_HASH');
  if (!expectedHash) return false;
  var computed = computeAdminHash(providedKey);
  return timingSafeEqual(computed, expectedHash.toString().trim().toLowerCase());
}
