import { formatCurrency } from '../utils/formatCurrency.js';

function EmiResult({ result }) {
  if (!result) {
    return <p className="result-empty">Enter valid loan details to see your EMI.</p>;
  }

  return (
    <dl className="result">
      <div className="result-row result-main">
        <dt>Monthly EMI</dt>
        <dd>{formatCurrency(result.monthlyEmi)}</dd>
      </div>
      <div className="result-row">
        <dt>Total interest</dt>
        <dd>{formatCurrency(result.totalInterest)}</dd>
      </div>
      <div className="result-row">
        <dt>Total payment</dt>
        <dd>{formatCurrency(result.totalPayment)}</dd>
      </div>
    </dl>
  );
}

export default EmiResult;
