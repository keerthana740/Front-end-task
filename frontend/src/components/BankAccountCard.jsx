import React from 'react';

const BankAccountCard = ({ account, isSelected, onSelect }) => {
  return (
    <div className={`account-card ${isSelected ? 'selected' : ''}`} onClick={() => onSelect(account)}>
      <div className="account-header">
        <div className="account-name">{account.bankName}</div>
        <div className="account-balance">${account.balance.toLocaleString()}</div>
      </div>
      <div className="activity">Last transaction: 2h ago • Active</div>
    </div>
  );
};

export default BankAccountCard;
