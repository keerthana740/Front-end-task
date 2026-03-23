import React from 'react';

const ActionButtons = ({ onDeposit, onWithdraw, onAddAccount }) => {
  return (
    <div className="action-buttons">
      <button className="btn btn-primary" onClick={onDeposit}>
        Add Money
      </button>
      <button className="btn btn-success" onClick={onWithdraw}>
        Withdraw
      </button>
      <button className="btn btn-secondary" onClick={onAddAccount}>
        Add Account
      </button>
    </div>
  );
};

export default ActionButtons;
