import React from 'react';
import './TransactionHistory.css';

const TransactionHistory = () => {
  const transactions = [
    {
      title: 'Added to Wallet',
      amount: '+$21,282',
      date: 'Aug 23, 2023',
      status: 'Success'
    },
    {
      title: 'Withdrawn',
      amount: '-$5,000',
      date: 'Aug 22, 2023',
      status: 'Pending'
    }
  ];

  const getBadgeStyle = (status) => status === 'Success' ? '#22c55e' : '#f59e0b';

  return (
    <div className="main-card">
      <div className="header">
        <h2 className="title">Transaction History</h2>
        <div className="menu">⋮</div>
      </div>
      <div className="list">
        {transactions.map((txn, index) => (
          <div key={index} className="row">
            <div className="left">
              <div className="title-row">{txn.title}</div>
              <div className="amount-row">{txn.amount}</div>
              <div className="date-row">{txn.date}</div>
            </div>
            <div className="badge" style={{ color: getBadgeStyle(txn.status), backgroundColor: getBadgeStyle(txn.status) + '20' }}>
              [ {txn.status} ]
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TransactionHistory;

