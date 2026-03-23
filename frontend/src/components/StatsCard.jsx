import React from 'react';

const StatsCard = ({ title, amount, change }) => {
  return (
    <div className="stats-card card">
      <div className="stat-title">{title}</div>
      <div className="stat-amount">${amount.toLocaleString()}</div>
      <div className="stat-change">{change}</div>
    </div>
  );
};

export default StatsCard;
