import React from 'react';
import StatsCard from './StatsCard';

const statsData = [
  {
    title: 'Total Revenue',
    value: '$48,290',
    change: '12.5%',
    changeType: 'positive',
    icon: '\u{1F4B0}',
  },
  {
    title: 'Active Users',
    value: '2,847',
    change: '8.1%',
    changeType: 'positive',
    icon: '\u{1F465}',
  },
  {
    title: 'Conversion Rate',
    value: '3.24%',
    change: '2.3%',
    changeType: 'negative',
    icon: '\u{1F4CA}',
  },
  {
    title: 'Avg. Session',
    value: '4m 32s',
    change: '5.7%',
    changeType: 'positive',
    icon: '\u{23F1}',
  },
];

function Dashboard() {
  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>Dashboard</h1>
        <p className="dashboard-subtitle">Welcome back! Here's what's happening today.</p>
      </div>

      <div className="stats-grid">
        {statsData.map((stat) => (
          <StatsCard key={stat.title} {...stat} />
        ))}
      </div>

      <div className="charts-section">
        <div className="chart-container">
          <h3>Revenue Over Time</h3>
          <p className="chart-placeholder">Chart coming soon...</p>
        </div>
        <div className="chart-container">
          <h3>Users by Source</h3>
          <p className="chart-placeholder">Chart coming soon...</p>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
