const test = require('node:test');
const assert = require('node:assert');
const { getDueState } = require('../src/utils/status');

const now = new Date('2026-12-18T10:00:00');
const day = (n) => new Date(2026, 11, 18 + n);

test('paid dues are always paid', () => {
  assert.strictEqual(getDueState({ status: 'paid', dueDate: day(-5) }, now), 'paid');
});
test('past pending dues are overdue', () => {
  assert.strictEqual(getDueState({ status: 'pending', dueDate: day(-1) }, now), 'overdue');
});
test('due within 3 days is due-soon (today included)', () => {
  assert.strictEqual(getDueState({ status: 'pending', dueDate: day(0) }, now), 'due-soon');
  assert.strictEqual(getDueState({ status: 'pending', dueDate: day(3) }, now), 'due-soon');
});
test('later dues are upcoming', () => {
  assert.strictEqual(getDueState({ status: 'pending', dueDate: day(10) }, now), 'upcoming');
});
