import React from 'react';

const TransactionItem = ({ transaction }) => {
  const isDeposit = transaction.type === 'deposit';
  const statusClass = `status status-${transaction.status}`;
  
  return (
    <div className="transaction-item">
      <div className="txn-type">
        <span style={{
          width: '12px', height: '12px', borderRadius: '50%',
          background: isDeposit ? '#10b981' : '#ef4444',
          display: 'inline-block',
          marginRight: '0.5rem'
        }}></span>
        {transaction.type.toUpperCase()}
      </div>
      <div className="txn-amount deposit" style={{ color: isDeposit ? '#10b981' : '#ef4444' }}>
        {isDeposit ? '+' : '-'}${transaction.amount.toLocaleString()}
      </div>
      <div style={{ textAlign: 'right', minWidth: '120px' }}>
        <div>{new Date(transaction.createdAt).toLocaleDateString()}</div>
        <div className={statusClass}>{transaction.status.toUpperCase()}</div>
      </div>
    </div>
  );
};

export default TransactionItem;
