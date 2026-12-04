import React from 'react';

export function Metric({ label, children }) {
  return <div className="metric"><span>{label}</span><strong>{children}</strong></div>;
}
