import React, { useState } from 'react';

const Settings = ({ userName, setUserName, userEmail, setUserEmail, darkMode, setDarkMode }) => {
  const [localName, setLocalName] = useState(userName);
  const [localEmail, setLocalEmail] = useState(userEmail);
  const [showSaved, setShowSaved] = useState(false);

  const handleSaveProfile = () => {
    setUserName(localName);
    setUserEmail(localEmail);
    setShowSaved(true);
    setTimeout(() => setShowSaved(false), 2000);
  };

  const handleLogout = () => {
    if (window.confirm('Logout?')) {
      console.log('Logged out');
      // Reset app state or redirect to login
    }
  };

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    // Optional: body.classList.toggle('dark')
    console.log('Dark mode:', !darkMode);
  };

  return (
    <div className="dashboard-container">
      <div className="card" style={{maxWidth: '600px'}}>
        <h2 className="section-title">Settings</h2>

        {/* Profile Section */}
        <div className="settings-section">
          <h3 style={{color: '#9ca3af', marginBottom: '16px', fontSize: '1.125rem'}}>Profile</h3>
          <div style={{display: 'flex', gap: '16px', alignItems: 'center', marginBottom: '16px'}}>
            <div className="avatar" style={{width: '64px', height: '64px', fontSize: '1.5rem'}}>JD</div>
            <button className="btn btn-secondary" style={{height: 'auto', padding: '8px 16px'}}>
              Change Photo
            </button>
          </div>
          <div style={{display: 'grid', gap: '12px', marginBottom: '20px'}}>
            <div>
              <label style={{display: 'block', color: '#9ca3af', marginBottom: '4px', fontSize: '0.875rem'}}>Name</label>
              <input 
                type="text" 
                value={localName}
                onChange={(e) => setLocalName(e.target.value)}
                className="settings-input"
                placeholder="Enter name"
              />
            </div>
            <div>
              <label style={{display: 'block', color: '#9ca3af', marginBottom: '4px', fontSize: '0.875rem'}}>Email</label>
              <input 
                type="email" 
                value={localEmail}
                onChange={(e) => setLocalEmail(e.target.value)}
                className="settings-input"
                placeholder="Enter email"
              />
            </div>
          </div>
          <button className="btn btn-primary" onClick={handleSaveProfile}>
            Save Profile
          </button>
          {showSaved && <div style={{color: '#22c55e', marginTop: '8px', fontSize: '0.875rem'}}>Saved!</div>}
        </div>

        {/* Preferences */}
        <div className="settings-section">
          <h3 style={{color: '#9ca3af', marginBottom: '16px', fontSize: '1.125rem'}}>Preferences</h3>
          <div style={{display: 'flex', alignItems: 'center', gap: '12px'}}>
            <span style={{fontWeight: '500'}}>Dark Mode</span>
            <button 
              className="btn" 
              style={{
                background: darkMode ? '#22c55e' : '#1f2a2a',
                color: darkMode ? 'white' : 'white',
                height: '36px',
                minWidth: '80px',
                borderRadius: '20px',
                padding: '0 16px',
                fontWeight: '600'
              }}
              onClick={toggleDarkMode}
            >
              {darkMode ? 'On' : 'Off'}
            </button>
          </div>
        </div>

        {/* Security */}
        <div className="settings-section">
          <h3 style={{color: '#9ca3af', marginBottom: '16px', fontSize: '1.125rem'}}>Security</h3>
          <div style={{display: 'flex', gap: '12px'}}>
            <button className="btn btn-secondary" style={{background: '#3b82f6', height: 'auto', padding: '12px 20px'}}>
              Change Password
            </button>
            <button className="btn btn-secondary" onClick={handleLogout} style={{background: '#ef4444', height: 'auto', padding: '12px 20px'}}>
              Logout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;

