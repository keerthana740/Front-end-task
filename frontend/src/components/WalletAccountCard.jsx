import React from 'react';

const WalletAccountCard = ({ wallet, isSelected, onSelect }) => {
  return (
    <div className={`account-card ${isSelected ? 'selected' : ''}`} onClick={() => onSelect(wallet)}>
      <div className="account-header">
        <div className="account-name">{wallet.name}</div>
        <div className="account-balance">${wallet.balance.toLocaleString()}</div>
      </div>
      <div className="activity">Last activity: 1d ago</div>
    </div>
  );
};

export default WalletAccountCard;
