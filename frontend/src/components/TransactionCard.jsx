import React from 'react';

const TransactionCard = ({ title, amount, date, status, type }) => {
  const isDeposit = type === 'deposit';
  const dotColor = isDeposit ? '#22c55e' : '#ef4444';
  const amountColor = isDeposit ? '#22c55e' : '#ef4444';
  const badgeBg = status === 'Success' ? '#1f3d2b' : '#3d2f1f';
  const badgeColor = status === 'Success' ? '#22c55e' : '#f59e0b';

  return (
    <div className="transaction-card">
      <div className="txn-left">
        <div className="status-dot" style={{ backgroundColor: dotColor }}></div>
        <div className="txn-info">
          <div className="txn-title">{title}</div>
          <div className="txn-date">{date}</div>
        </div>
      </div>
      <div className="txn-right">
        <div className="txn-amount" style={{ color: amountColor }}>
          {isDeposit ? '+' : '-'}${amount.toLocaleString()}
        </div>
        <div 
          className="status-badge" 
          style={{ 
            backgroundColor: badgeBg, 
            color: badgeColor 
          }}
        >
          {status}
        </div>
      </div>
    </div>
  );
};

export default TransactionCard;

