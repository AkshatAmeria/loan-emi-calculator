import { expect, test } from 'vitest';
import { validateLoan } from './validateLoan.js';

const validLoan = { amount: '500000', rate: '10', years: '5' };

test('accepts a valid loan', () => {
  expect(validateLoan(validLoan)).toEqual({});
});

test('accepts the lowest and highest allowed values', () => {
  expect(validateLoan({ amount: '1000', rate: '0', years: '1' })).toEqual({});
  expect(validateLoan({ amount: '100000000', rate: '50', years: '30' })).toEqual({});
});

test('rejects empty fields', () => {
  const errors = validateLoan({ amount: '', rate: '', years: '' });
  expect(Object.keys(errors)).toEqual(['amount', 'rate', 'years']);
});

test.each([
  ['amount', '999'],
  ['amount', '-5000'],
  ['amount', '100000001'],
  ['rate', '-1'],
  ['rate', '51'],
  ['years', '0'],
  ['years', '31'],
  ['years', '2.5'],
])('rejects %s = %s', (field, value) => {
  const errors = validateLoan({ ...validLoan, [field]: value });
  expect(Object.keys(errors)).toEqual([field]);
});
