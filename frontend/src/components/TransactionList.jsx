import React from 'react';
import TransactionItem from './TransactionItem';

const TransactionList = ({ transactions }) => {
  return (
    <div className="transaction-list">
      <h3 style={{ marginBottom: '1rem' }}>Recent Transactions</h3>
      {transactions.map((txn) => (
        <TransactionItem key={txn._id} transaction={txn} />
      ))}
      {transactions.length === 0 && (
        <div style={{ textAlign: 'center', color: '#6b7280', padding: '2rem' }}>
          No transactions yet
        </div>
      )}
    </div>
  );
};

export default TransactionList;
