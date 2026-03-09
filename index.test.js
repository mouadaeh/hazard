const { test } = require('node:test');
const assert = require('node:assert/strict');
const { isAvailable } = require('./index');

test('isAvailable returns false for null', () => {
  assert.equal(isAvailable(null), false);
});

test('isAvailable returns false for undefined', () => {
  assert.equal(isAvailable(undefined), false);
});

test('isAvailable returns false for empty string', () => {
  assert.equal(isAvailable(''), false);
});

test('isAvailable returns false for whitespace string', () => {
  assert.equal(isAvailable('   '), false);
});

test('isAvailable returns false for empty array', () => {
  assert.equal(isAvailable([]), false);
});

test('isAvailable returns true for a non-empty string', () => {
  assert.equal(isAvailable('hello'), true);
});

test('isAvailable returns true for a number', () => {
  assert.equal(isAvailable(42), true);
});

test('isAvailable returns true for a non-empty array', () => {
  assert.equal(isAvailable([1, 2, 3]), true);
});

test('isAvailable returns true for an object', () => {
  assert.equal(isAvailable({ key: 'value' }), true);
});

test('isAvailable returns true for zero', () => {
  assert.equal(isAvailable(0), true);
});

test('isAvailable returns true for false boolean', () => {
  assert.equal(isAvailable(false), true);
});
