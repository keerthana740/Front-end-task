import React from 'react';

const BalanceCard = ({ balance, changePercent }) => {
  const changeClass = changePercent >= 0 ? 'positive' : 'negative';
  const symbol = changePercent >= 0 ? '+' : '';

  return (
<div className="card balance-card">
      <div className="balance-title">Total Balance</div>
      <div className="balance-amount">${balance.toLocaleString()}</div>
      <div className={`balance-change change ${changeClass}`}>
        {symbol}{changePercent.toFixed(2)}% from last month
      </div>
    </div>
  );
};

export default BalanceCard;
