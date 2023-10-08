import React from 'react';

function StatsCard({ title, value, change, changeType, icon }) {
  const isPositive = changeType === 'positive';

  return (
    <div className="stats-card">
      <div className="stats-card-header">
        <span className="stats-card-title">{title}</span>
        <span className="stats-card-icon">{icon}</span>
      </div>
      <div className="stats-card-value">{value}</div>
      <div className={`stats-card-change ${isPositive ? 'positive' : 'negative'}`}>
        <span>{isPositive ? '\u2191' : '\u2193'} {change}</span>
        <span className="stats-card-period">vs last month</span>
      </div>
    </div>
  );
}

export default StatsCard;
