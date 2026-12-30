import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeCloudTransform,
  filterDishesByDiet,
  formatRupees,
  getNextReviewIndex,
  validateEmailSignup,
  validateReservationInput,
} from './restaurantLogic';

test('formatRupees formats INR with Indian grouping', () => {
  assert.equal(formatRupees(890), '₹890');
  assert.equal(formatRupees(1850), '₹1,850');
  assert.equal(formatRupees(125000), '₹1,25,000');
  assert.equal(formatRupees(-50), '₹0');
});

test('validateReservationInput catches empty and invalid fields', () => {
  const result = validateReservationInput(
    { name: 'A', persons: '0', time: '', date: '2026-12-01' },
    '2026-12-29'
  );
  assert.equal(result.valid, false);
  assert.ok(result.errors.name);
  assert.ok(result.errors.persons);
  assert.ok(result.errors.time);
  assert.ok(result.errors.date);
});

test('validateReservationInput accepts valid future booking', () => {
  const result = validateReservationInput(
    { name: '  Priya Sharma  ', persons: '4', time: '20:00', date: '2026-12-31' },
    '2026-12-29'
  );
  assert.equal(result.valid, true);
  assert.deepEqual(result.sanitized, {
    name: 'Priya Sharma',
    persons: 4,
    time: '20:00',
    date: '2026-12-31',
  });
});

test('validateEmailSignup checks empty, malformed, and valid emails', () => {
  assert.equal(validateEmailSignup('').valid, false);
  assert.equal(validateEmailSignup('not-an-email').valid, false);
  assert.equal(validateEmailSignup('guest@aangan.in').valid, true);
  assert.equal(validateEmailSignup('  guest@aangan.in ').email, 'guest@aangan.in');
});

test('computeCloudTransform parts clouds smoothly and fades caption in', () => {
  const start = computeCloudTransform(0);
  const mid = computeCloudTransform(0.5);
  const end = computeCloudTransform(1);

  assert.equal(start.leftX, 0);
  assert.equal(start.rightX, 0);
  assert.equal(start.opacity, 1);
  assert.equal(start.captionOpacity, 0);

  assert.ok(mid.leftX < -50);
  assert.ok(mid.rightX > 50);
  assert.ok(mid.captionOpacity > 0);

  assert.ok(end.leftX <= -100);
  assert.ok(end.rightX >= 100);
  assert.equal(end.opacity, 0);
  assert.equal(end.captionOpacity, 1);
});

test('getNextReviewIndex clamps strictly within carousel bounds', () => {
  assert.equal(getNextReviewIndex(0, 'prev', 4, 2), 0);
  assert.equal(getNextReviewIndex(0, 'next', 4, 2), 1);
  assert.equal(getNextReviewIndex(1, 'next', 4, 2), 2);
  assert.equal(getNextReviewIndex(2, 'next', 4, 2), 2);
  assert.equal(getNextReviewIndex(2, 'prev', 4, 2), 1);
});

test('filterDishesByDiet filters dishes accurately by diet choice', () => {
  const sample = [
    { id: '1', diet: 'veg' as const },
    { id: '2', diet: 'non-veg' as const },
    { id: '3', diet: 'veg' as const },
  ];
  assert.equal(filterDishesByDiet(sample, 'all').length, 3);
  assert.deepEqual(
    filterDishesByDiet(sample, 'veg').map((d) => d.id),
    ['1', '3']
  );
  assert.deepEqual(
    filterDishesByDiet(sample, 'non-veg').map((d) => d.id),
    ['2']
  );
});
