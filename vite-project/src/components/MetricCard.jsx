import React from 'react';
import './MetricCard.css';

// This component takes 3 'props': title, value, and unit
function MetricCard({ title, value, unit }) {
  return (
    <div className="metric-card">
      <h3 className="card-title">{title}</h3>
      <p className="card-value">
        {value}
        <span className="card-unit"> {unit}</span>
      </p>
    </div>
  );
}

export default MetricCard;