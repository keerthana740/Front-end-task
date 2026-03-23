import React from 'react';

const Navbar = ({ user, onSearch, activePage, onNavClick }) => {
  const navLinks = [
    { id: 'home', label: 'Home', page: 'home' },
    { id: 'customers', label: 'Customers', page: 'customers' },
    { id: 'settings', label: 'Settings', page: 'settings' }
  ];

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        {/* LEFT - User Info */}
        <div className="navbar-left">
          <div 
            className="avatar" 
            style={{
              width: '48px',
              height: '48px',
              background: '#22c55e',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white',
              fontWeight: 'bold',
              fontSize: '1.25rem',
              cursor: 'pointer',
              border: '2px solid #1f2a2a'
            }}
            title="Upload profile photo"
          >
            JD
          </div>
          <div>
            <div className="name">{user?.name || 'User'}</div>
            <div className="email">{user?.email || 'user@example.com'}</div>
          </div>
        </div>

        {/* CENTER - Nav Links */}
        <div className="nav-center">
          {navLinks.map((link) => (
            <button
              key={link.id}
              className={`nav-link ${activePage === link.page ? 'active' : ''}`}
              onClick={() => onNavClick(link.page)}
              style={{background: 'none', border: 'none', cursor: 'pointer'}}
            >
              {link.label}
            </button>
          ))}
        </div>

        {/* RIGHT - Search */}
        <div className="navbar-right">
          <input 
            type="text" 
            className="search-input" 
            placeholder="Search transactions..."
            onChange={(e) => onSearch(e.target.value)}
          />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

