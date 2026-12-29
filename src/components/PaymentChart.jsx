import { useCallback, useState } from 'react';
import { formatCurrency } from '../utils/formatCurrency.js';

// Pie chart: how much of the total payment is principal and how much is interest.
function PaymentChart({ principal, interest }) {
  // The slice under the pointer and where to show its tooltip, or null.
  const [tooltip, setTooltip] = useState(null);

  const handlePointerMove = useCallback((event) => {
    const pie = event.currentTarget.getBoundingClientRect();

    setTooltip({
      slice: event.target.dataset.slice,
      left: event.clientX - pie.left,
      top: event.clientY - pie.top,
    });
  }, []);

  const hideTooltip = useCallback(() => setTooltip(null), []);

  const principalPercent = (principal / (principal + interest)) * 100;
  const interestPercent = 100 - principalPercent;

  const principalLabel = `${principalPercent.toFixed(1)}%`;
  const interestLabel = `${interestPercent.toFixed(1)}%`;

  return (
    <figure className="chart">
      <div className="pie-wrapper">
        <svg
          className="pie"
          viewBox="0 0 100 100"
          role="img"
          aria-label={`Pie chart: principal ${principalLabel}, interest ${interestLabel}`}
          onPointerMove={handlePointerMove}
          onPointerLeave={hideTooltip}
        >
          {/* A full circle for the principal, with the interest slice drawn on top */}
          <circle className="pie-principal" data-slice="principal" cx="50" cy="50" r="50" />
          {interest > 0 && <InterestSlice startPercent={principalPercent} />}
        </svg>

        {tooltip?.slice && (
          <div className="tooltip" style={{ left: tooltip.left, top: tooltip.top }}>
            <strong>{formatCurrency(tooltip.slice === 'principal' ? principal : interest)}</strong>
            {tooltip.slice === 'principal'
              ? `Principal ${principalLabel}`
              : `Interest ${interestLabel}`}
          </div>
        )}
      </div>

      <figcaption className="legend">
        <LegendItem name="Principal" color="principal" amount={principal} percent={principalLabel} />
        <LegendItem name="Interest" color="interest" amount={interest} percent={interestLabel} />
      </figcaption>
    </figure>
  );
}

// The slice runs clockwise from startPercent back to the top of the circle.
function InterestSlice({ startPercent }) {
  const angle = (startPercent / 100) * 2 * Math.PI;
  const startX = 50 + 50 * Math.sin(angle);
  const startY = 50 - 50 * Math.cos(angle);
  const isMoreThanHalf = startPercent < 50 ? 1 : 0;

  return (
    <>
      <path
        className="pie-interest"
        data-slice="interest"
        d={`M 50 50 L ${startX} ${startY} A 50 50 0 ${isMoreThanHalf} 1 50 0 Z`}
      />
      {/* Thin white lines between the two slices */}
      <path className="pie-divider" fill="none" d={`M 50 0 L 50 50 L ${startX} ${startY}`} />
    </>
  );
}

function LegendItem({ name, color, amount, percent }) {
  return (
    <div className="legend-item">
      <span className={`legend-color legend-${color}`} />
      <div>
        <div>
          {name} <strong>{percent}</strong>
        </div>
        <div className="legend-amount">{formatCurrency(amount)}</div>
      </div>
    </div>
  );
}

export default PaymentChart;
