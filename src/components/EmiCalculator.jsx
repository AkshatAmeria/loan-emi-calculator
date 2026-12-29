import { useCallback, useMemo, useState } from 'react';
import InputField from './InputField.jsx';
import EmiResult from './EmiResult.jsx';
import PaymentChart from './PaymentChart.jsx';
import { calculateEmi } from '../utils/calculateEmi.js';
import { validateLoan } from '../utils/validateLoan.js';

const DEFAULT_LOAN = { amount: '500000', rate: '10', years: '5' };

function EmiCalculator() {
  // Values are kept as text, exactly as typed, so a field can be empty.
  const [loan, setLoan] = useState(DEFAULT_LOAN);

  // One handler for all fields: the input's name tells us which value to update.
  const handleChange = useCallback((event) => {
    const { name, value } = event.target;
    setLoan((previousLoan) => ({ ...previousLoan, [name]: value }));
  }, []);

  const handleReset = useCallback(() => setLoan(DEFAULT_LOAN), []);

  const errors = useMemo(() => validateLoan(loan), [loan]);

  const result = useMemo(() => {
    const hasErrors = Object.keys(errors).length > 0;
    if (hasErrors) return null;

    return calculateEmi(Number(loan.amount), Number(loan.rate), Number(loan.years));
  }, [loan, errors]);

  return (
    <section className="card">
      <h1>Loan EMI Calculator</h1>

      <div className="calculator">
        <div className="inputs">
          <InputField
            label="Loan amount (₹)"
            name="amount"
            value={loan.amount}
            error={errors.amount}
            onChange={handleChange}
          />
          <InputField
            label="Interest rate (% per year)"
            name="rate"
            value={loan.rate}
            error={errors.rate}
            onChange={handleChange}
          />
          <InputField
            label="Tenure (years)"
            name="years"
            value={loan.years}
            error={errors.years}
            onChange={handleChange}
          />

          <button type="button" onClick={handleReset}>
            Reset
          </button>
        </div>

        <div className="output">
          <div aria-live="polite">
            <EmiResult result={result} />
          </div>

          {result && (
            <PaymentChart principal={Number(loan.amount)} interest={result.totalInterest} />
          )}
        </div>
      </div>
    </section>
  );
}

export default EmiCalculator;
