
import React from 'react';

const Spinner: React.FC<{ className?: string }> = ({ className = "w-5 h-5" }) => (
  <div
    className={`animate-spin rounded-full border-2 border-white border-t-transparent ${className}`}
    role="status"
    aria-label="loading"
  ></div>
);

export default Spinner;
