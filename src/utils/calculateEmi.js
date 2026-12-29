export function calculateEmi(amount, yearlyRate, years) {
  const months = years * 12;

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
