import React from 'react';

const Customers = ({ customers, setCustomers }) => {
  const addCustomer = () => {
    const newCustomer = {
      id: Date.now(),
      name: `Customer ${customers.length + 1}`,
      email: `customer${customers.length + 1}@example.com`,
      balance: Math.floor(Math.random() * 5000),
      status: 'Active'
    };
    setCustomers(prev => [...prev, newCustomer]);
  };

  const toggleStatus = (id) => {
    setCustomers(prev => prev.map(c => c.id === id ? { ...c, status: c.status === 'Active' ? 'Inactive' : 'Active' } : c));
  };

  const deleteCustomer = (id) => {
    setCustomers(prev => prev.filter(c => c.id !== id));
  };

  return (
    <div className="dashboard-container">
      <div className="card">
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px'}}>
          <h2 className="section-title">Customers ({customers.length})</h2>
          <button className="btn btn-primary" onClick={addCustomer} style={{height: '36px', padding: '0 16px', flexShrink: 0}}>
            + Add Customer
          </button>
        </div>
        
        <div className="customers-list">
          {customers.map((customer) => (
            <div key={customer.id} className="customer-card">
              <div className="customer-info">
                <div className="customer-name">{customer.name}</div>
                <div className="customer-email">{customer.email}</div>
              </div>
              <div className="customer-meta">
                <div className="customer-balance">${customer.balance.toLocaleString()}</div>
                <div className={`customer-status ${customer.status.toLowerCase()}`}>
                  {customer.status}
                </div>
              </div>
              <div className="customer-actions">
                <button 
                  onClick={() => toggleStatus(customer.id)}
                  className="btn btn-secondary" 
                  style={{padding: '4px 12px', fontSize: '12px', height: 'auto'}}
                >
                  {customer.status === 'Active' ? 'Suspend' : 'Activate'}
                </button>
                <button 
                  onClick={() => deleteCustomer(customer.id)}
                  className="btn btn-secondary" 
                  style={{padding: '4px 12px', fontSize: '12px', height: 'auto', background: '#dc2626'}}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
          {customers.length === 0 && (
            <div style={{textAlign: 'center', color: '#9ca3af', padding: '40px'}}>
              No customers yet. Add your first customer!
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Customers;

