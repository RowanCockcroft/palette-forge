'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { normalizeHex, shades, cssVariables, contrastRatio } = require('./index');
test('normalizes valid colors', () => { assert.equal(normalizeHex('#A1b2C3'), 'a1b2c3'); assert.throws(() => normalizeHex('xyz')); });
test('creates ten ordered shades', () => { assert.equal(shades('3366cc').length, 10); assert.equal(shades('3366cc')[5], '3366cc'); });
test('formats CSS variables', () => { assert.equal((cssVariables('3366cc').match(/--color/g) || []).length, 10); });
test('computes known contrast ratios', () => { assert.equal(contrastRatio('000000', 'ffffff'), 21); assert.equal(contrastRatio('ffffff', 'ffffff'), 1); });
