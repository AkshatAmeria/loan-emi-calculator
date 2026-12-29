// Returns an error message for each invalid field.
// An empty object means everything is valid.
export function validateLoan({ amount, rate, years }) {
  const errors = {};

  if (!isInRange(amount, 1000, 100000000)) {
    errors.amount = 'Enter an amount between ₹1,000 and ₹10,00,00,000.';
  }

  if (!isInRange(rate, 0, 50)) {
    errors.rate = 'Enter an interest rate between 0% and 50%.';
  }

  if (!isInRange(years, 1, 30) || !Number.isInteger(Number(years))) {
    errors.years = 'Enter a whole number of years between 1 and 30.';
  }

  return errors;
}

function isInRange(text, min, max) {
  if (text.trim() === '') return false;

  const number = Number(text);
  return number >= min && number <= max;
}
