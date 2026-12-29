import { expect, test } from 'vitest';
import { calculateEmi } from './calculateEmi.js';

test('calculates EMI and total interest', () => {
  const result = calculateEmi(500000, 10, 5);

  expect(result.monthlyEmi).toBeCloseTo(10623.52, 2);
  expect(result.totalInterest).toBeCloseTo(137411.34, 1);
});

test('splits the amount equally when interest is 0%', () => {
  const result = calculateEmi(120000, 0, 1);

  expect(result.monthlyEmi).toBe(10000);
  expect(result.totalInterest).toBe(0);
});

test('0% interest is exactly zero even when the EMI does not divide evenly', () => {
  const result = calculateEmi(100000000, 0, 30);

  expect(result.totalInterest).toBe(0);
  expect(result.totalPayment).toBe(100000000);
});
