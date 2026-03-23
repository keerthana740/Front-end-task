import React from 'react';

const WalletCard = ({ name, balance, change, accentColor }) => {
  return (
    <div 
      className="wallet-card"
      style={{
        backgroundColor: '#121717',
        border: '1px solid #1f2a2a',
        borderRadius: '12px',
        padding: '16px',
        width: '180px',
        height: '100px',
        minWidth: '160px',
        flexShrink: '0',
        display: 'flex',
        flexDirection: 'column',
        cursor: 'pointer',
        transition: 'all 0.2s ease',
        '--accent-color': accentColor
      }}
    >
      {/* Wallet Icon Placeholder */}
      <div 
        style={{
          width: '32px',
          height: '32px',
          backgroundColor: accentColor,
          borderRadius: '8px',
          marginBottom: '8px'
        }}
      />
      
      {/* Wallet Name */}
      <div 
        className="wallet-name"
        style={{
          fontWeight: 'bold',
          color: 'white',
          fontSize: '14px',
          marginBottom: '4px',
          lineHeight: '1.2'
        }}
      >
        {name}
      </div>
      
      {/* Balance */}
      <div 
        className="wallet-balance"
        style={{
          fontSize: '20px',
          fontWeight: 'bold',
          color: 'white',
          marginBottom: '8px',
          lineHeight: '1.1'
        }}
      >
        ${balance.toLocaleString()}
      </div>
      
      {/* Change / Subtitle */}
      <div 
        className="wallet-change"
        style={{
          fontSize: '12px',
          color: '#9ca3af'
        }}
      >
        {change}
      </div>
    </div>
  );
};

export default WalletCard;

