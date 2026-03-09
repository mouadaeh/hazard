/**
 * Checks whether the given value is available (not null, undefined, or empty).
 * @param {*} value - The value to check.
 * @returns {boolean} True if the value is available, false otherwise.
 */
function isAvailable(value) {
  if (value === null || value === undefined) {
    return false;
  }
  if (typeof value === 'string' && value.trim() === '') {
    return false;
  }
  if (Array.isArray(value) && value.length === 0) {
    return false;
  }
  return true;
}

module.exports = { isAvailable };
