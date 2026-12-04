import React from 'react';

export function Metric({ label, children }) {
  return <div className="metric"><span>{label}</span><strong>{children}</strong></div>;
}

export function Field({ label, children }) {
  return <label className="field">{label}{children}</label>;
}
