import { useCallback, useState } from 'react';

function Logo() {
  const [isMissing, setIsMissing] = useState(false);

  const handleError = useCallback(() => setIsMissing(true), []);

  if (isMissing) {
    return <div className="logo-placeholder">Your logo here</div>;
  }

  return <img className="logo" src="/logo.png" alt="Logo" onError={handleError} />;
}

export default Logo;
