import React from 'react';

const BankCard = ({ bankName, balance, change, accentColor }) => {
  return (
    <div 
      className="bank-card"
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
      {/* Bank Logo Placeholder */}
      <div 
        style={{
          width: '32px',
          height: '32px',
          backgroundColor: accentColor,
          borderRadius: '8px',
          marginBottom: '8px'
        }}
      />
      
      {/* Bank Name */}
      <div 
        style={{
          fontWeight: 'bold',
          color: 'white',
          fontSize: '14px',
          marginBottom: '4px',
          lineHeight: '1.2'
        }}
      >
        {bankName}
      </div>
      
      {/* Balance */}
      <div 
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
      
      {/* Subtitle / Change */}
      <div 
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

export default BankCard;

