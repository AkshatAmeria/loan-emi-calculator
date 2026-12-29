import { memo } from 'react';

// memo: a field re-renders only when its own value or error changes.
const InputField = memo(function InputField({ label, name, value, error, onChange }) {
  const errorId = `${name}-error`;

  return (
    <div className="field">
      <label htmlFor={name}>{label}</label>
      <input
        id={name}
        name={name}
        type="number"
        min="0"
        step="any"
        value={value}
        onChange={onChange}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
      />
      {error && (
        <p id={errorId} className="error">
          {error}
        </p>
      )}
    </div>
  );
});

export default InputField;
