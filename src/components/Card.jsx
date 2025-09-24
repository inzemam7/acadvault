import React from 'react';

export default function Card({ title, children }) {
  return (
    <div className="card">
      {title && <h2 className="text-xl font-semibold mb-2">{title}</h2>}
      <div className="text-sm text-gray-700">{children}</div>
    </div>
  );
} 