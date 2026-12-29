// EMI = P * r * (1 + r)^n / ((1 + r)^n - 1)
// P = loan amount, r = monthly interest rate, n = number of months
export function calculateEmi(amount, yearlyRate, years) {
  const months = years * 12;
  const monthlyRate = yearlyRate / 12 / 100;

  let monthlyEmi;
  if (monthlyRate === 0) {
    // The formula would divide by zero, so split the amount equally.
    monthlyEmi = amount / months;
  } else {
    const growth = (1 + monthlyRate) ** months;
    monthlyEmi = (amount * monthlyRate * growth) / (growth - 1);
  }

  const totalPayment = monthlyEmi * months;
  const totalInterest = totalPayment - amount;

  return { monthlyEmi, totalInterest, totalPayment };
}
