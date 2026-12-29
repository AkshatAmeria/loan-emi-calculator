// EMI = P * r * (1 + r)^n / ((1 + r)^n - 1)
// P = loan amount, r = monthly interest rate, n = number of months
export function calculateEmi(amount, yearlyRate, years) {
  const months = years * 12;

  // At 0% the formula would divide by zero, so split the amount equally.
  if (yearlyRate === 0) {
    return { monthlyEmi: amount / months, totalInterest: 0, totalPayment: amount };
  }

  const monthlyRate = yearlyRate / 12 / 100;
  const growth = (1 + monthlyRate) ** months;

  const monthlyEmi = (amount * monthlyRate * growth) / (growth - 1);
  const totalPayment = monthlyEmi * months;
  const totalInterest = totalPayment - amount;

  return { monthlyEmi, totalInterest, totalPayment };
}
