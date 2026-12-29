import { useCallback, useState } from 'react';

// To add the logo, save the image as public/logo.png.
// Until then, a placeholder box is shown in its place.
function Logo() {
  const [isMissing, setIsMissing] = useState(false);

  const handleError = useCallback(() => setIsMissing(true), []);

  if (isMissing) {
    return <div className="logo-placeholder">Your logo here</div>;
  }

  return <img className="logo" src="/logo.png" alt="Logo" onError={handleError} />;
}

export default Logo;
