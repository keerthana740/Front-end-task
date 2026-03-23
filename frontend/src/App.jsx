import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Avatar from './components/Avatar';
import Profile from './components/Profile';
import Customers from './components/Customers';
import Settings from './components/Settings';
import BankCard from './components/BankCard';
import WalletCard from './components/WalletCard';
import WalletChart from './components/WalletChart';
import './styles/Dashboard.css';

const App = () => {
  // Core state
  const [activePage, setActivePage] = useState('home');
  const [balance, setBalance] = useState(45000);
  const [transactions, setTransactions] = useState([]);
  const [banks, setBanks] = useState([
    { name: 'Chase Bank', balance: 25000, change: '+12%', accentColor: '#2563eb' },
    { name: 'Wells Fargo', balance: 18000, change: '-2%', accentColor: '#b91c1c' },
    { name: 'Bank of America', balance: 32000, change: '+8%', accentColor: '#1d4ed8' },
    { name: 'Citi Bank', balance: 15000, change: '+5%', accentColor: '#0f62fe' }
  ]);
  const [wallets, setWallets] = useState([
    { name: 'Main Wallet', balance: 10000, change: '+5%', accentColor: '#2563eb' },
    { name: 'Savings Wallet', balance: 12500, change: '+8%', accentColor: '#22c55e' },
    { name: 'Crypto Wallet', balance: 8420, change: '+15%', accentColor: '#a855f7' },
    { name: 'Investment Wallet', balance: 28000, change: '+3%', accentColor: '#f59e0b' }
  ]);
  const [customers, setCustomers] = useState([
    { id: 1, name: 'John Doe', email: 'john@example.com', balance: 1200, status: 'Active' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com', balance: 3500, status: 'Active' },
    { id: 3, name: 'Bob Johnson', email: 'bob@example.com', balance: 800, status: 'Inactive' }
  ]);
  const [searchTerm, setSearchTerm] = useState('');

  const [userName, setUserName] = useState('John Doe');
  const [userEmail, setUserEmail] = useState('john@example.com');
  const [darkMode, setDarkMode] = useState(true);
  const user = { name: userName, email: userEmail };

  const handleNavClick = (page) => {
    setActivePage(page);
  };

  const handleSearch = (term) => {
    setSearchTerm(term);
  };

  const filteredTransactions = transactions.filter(tx =>
    tx.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAddToWallet = () => {
    const amount = 1000 + Math.floor(Math.random() * 500);
    setBalance(prev => prev + amount);
    setTransactions(prev => [{
      title: 'Added to Wallet',
      amount,
      type: 'deposit',
      date: new Date().toLocaleString()
    }, ...prev]);
  };

  const handleWithdraw = () => {
    const amount = 500 + Math.floor(Math.random() * 300);
    if (balance >= amount) {
      setBalance(prev => prev - amount);
      setTransactions(prev => [{
        title: 'Withdrawn from Wallet',
        amount: -amount,
        type: 'withdraw',
        date: new Date().toLocaleString()
      }, ...prev]);
    }
  };

  const handleAddNewAccount = () => {
    const bankNames = ['PNC Bank', 'TD Bank', 'US Bank', 'Capital One'];
    const newBank = {
      name: bankNames[Math.floor(Math.random() * bankNames.length)],
      balance: Math.floor(Math.random() * 10000),
      change: (Math.random() > 0.5 ? '+' : '') + Math.floor(Math.random() * 10) + '%',
      accentColor: ['#059669', '#dc2626', '#7c3aed', '#ea580c'][Math.floor(Math.random() * 4)]
    };
    setBanks(prev => [...prev, newBank]);
  };

  const renderPage = () => {
    switch (activePage) {
      case 'home':
        return (
          <div className="dashboard-container">
            <div className="main-grid">
              <div className="left-column">
                <div className="card balance-card">
                  <div className="card-title">Total Balance</div>
                  <div className="balance-main">
                    <div className="balance-number">${balance.toLocaleString()}</div>
                    <div className="balance-change">+20.1% from last month</div>
                  </div>
                  <div className="buttons-row">
                    <button className="btn btn-primary" onClick={handleAddToWallet}>
                      Add to wallet
                    </button>
                    <button className="btn btn-secondary" onClick={handleWithdraw}>
                      Withdraw
                    </button>
                    <button className="btn btn-secondary" onClick={handleAddNewAccount}>
                      Add New Account
                    </button>
                  </div>
                </div>

                <div className="stats-row">
                  <div className="card stats-card">
                    <div className="stats-title">Referral Bonus</div>
                    <div className="stats-amount">$250</div>
                    <div className="stats-change">+12.5%</div>
                  </div>
                  <div className="card stats-card">
                    <div className="stats-title">Total Referral</div>
                    <div className="stats-amount">$1,250</div>
                    <div className="stats-change">+8.3%</div>
                  </div>
                </div>

                <div className="section">
                  <h3 className="section-title">Associated Bank Accounts ({banks.length})</h3>
                  <div className="accounts-scroll">
                    {banks.map((bank, index) => (
                      <BankCard 
                        key={index}
                        bankName={bank.name} 
                        balance={bank.balance} 
                        change={bank.change} 
                        accentColor={bank.accentColor} 
                      />
                    ))}
                  </div>
                </div>

                <div className="section">
                  <h3 className="section-title">Wallet Accounts ({wallets.length})</h3>
                  <div className="accounts-scroll">
                    {wallets.map((wallet, index) => (
                      <WalletCard 
                        key={index}
                        name={wallet.name} 
                        balance={wallet.balance} 
                        change={wallet.change} 
                        accentColor={wallet.accentColor} 
                      />
                    ))}
                  </div>
                </div>
              </div>

              <div className="right-column">
                <div className="card chart-card">
                  <div className="card-title">Overall Wallet Chart</div>
                  <div className="chart-subtitle">Showing your wallet balances over time</div>
                  <div className="chart-container">
                    <WalletChart />
                  </div>
                </div>

                <div className="card transaction-card">
                  <h3 className="section-title">Recent Transactions ({filteredTransactions.length})</h3>
                  <div className="transactions-list">
                    {filteredTransactions.map((txn, index) => (
                      <div key={index} className="transaction-row">
                        <div className="transaction-left">
                          <div className="transaction-title">{txn.title}</div>
                          <div className={`transaction-amount ${txn.amount > 0 ? 'positive' : 'negative'}`}>
                            {txn.amount > 0 ? '+' : ''}${Math.abs(txn.amount).toLocaleString()}
                          </div>
                          <div className="transaction-date">{txn.date}</div>
                        </div>
                        <div className={`status-badge ${txn.type}`}>
                          {txn.type.charAt(0).toUpperCase() + txn.type.slice(1)}
                        </div>
                      </div>
                    ))}
                    {filteredTransactions.length === 0 && (
                      <div style={{ textAlign: 'center', color: '#9ca3af', padding: '40px' }}>
                        {searchTerm ? `No transactions found for "${searchTerm}"` : 'No transactions yet. Make some deposits/withdrawals!'}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      case 'profile':
        return <Profile />;
      case 'customers':
        return <Customers customers={customers} setCustomers={setCustomers} />;

      case 'settings':
        return <Settings userName={userName} setUserName={setUserName} userEmail={userEmail} setUserEmail={setUserEmail} darkMode={darkMode} setDarkMode={setDarkMode} />;
      default:
        return <Profile />;
    }
  };

  return (
    <div className="app-wrapper">
      <Navbar user={user} onSearch={handleSearch} activePage={activePage} onNavClick={handleNavClick} />
      {renderPage()}
    </div>
  );
};

export default App;

