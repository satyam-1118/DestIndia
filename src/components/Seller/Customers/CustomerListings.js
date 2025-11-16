// CustomerListing.js
import React from 'react';
import Sidebar from '../Common/Sidebar';
import './CustomerListing.css';

const CustomerListing = () => {
  const customers = [
    {
      id: 1,
      name: 'John Smith',
      email: 'john.smith@email.com',
      totalOrders: 15,
      totalSpent: 2499,
      lastOrder: '2024-02-20',
      status: 'active',
      joinDate: '2023-12-15',
      avatar: '/api/placeholder/50/50'
    },
    {
      id: 2,
      name: 'Sarah Johnson',
      email: 'sarah.j@email.com',
      totalOrders: 8,
      totalSpent: 1299,
      lastOrder: '2024-02-18',
      status: 'active',
      joinDate: '2024-01-05',
      avatar: '/api/placeholder/50/50'
    },
    {
      id: 3,
      name: 'Michael Brown',
      email: 'michael.b@email.com',
      totalOrders: 3,
      totalSpent: 499,
      lastOrder: '2024-02-10',
      status: 'inactive',
      joinDate: '2024-01-20',
      avatar: '/api/placeholder/50/50'
    },
  ];

  return (
    <div className="layout">
      <div className="sidebar-container">
        <Sidebar />
      </div>
      <div className="main-content">
        <h1>All Customers</h1>
        
        <div className="search-row">
          <input 
            type="text" 
            placeholder="Search customers..." 
            className="search-input"
          />
          <div className="view-controls">
            <button className="icon-btn filter-btn">Filter</button>
          </div>
        </div>

        <div className="customer-grid">
          {customers.map(customer => (
            <div key={customer.id} className="customer-card">
              <div className="customer-header">
                <img 
                  src={customer.avatar}
                  alt={customer.name} 
                  className="customer-avatar"
                />
                <div className="customer-info">
                  <h3>{customer.name}</h3>
                  <p className="customer-email">{customer.email}</p>
                </div>
                <span className={`status-badge ${customer.status}`}>
                  {customer.status === 'active' ? 'Active' : 'Inactive'}
                </span>
              </div>
              <div className="card-body">
                <div className="stats-grid">
                  <div className="stat-item">
                    <span className="stat-label">Total Orders</span>
                    <span className="stat-value">{customer.totalOrders}</span>
                  </div>
                  <div className="stat-item">
                    <span className="stat-label">Total Spent</span>
                    <span className="stat-value">${customer.totalSpent}</span>
                  </div>
                </div>
                <div className="customer-meta">
                  <div className="meta-item">
                    <span className="meta-label">Last Order:</span>
                    <span className="meta-value">{customer.lastOrder}</span>
                  </div>
                  <div className="meta-item">
                    <span className="meta-label">Joined:</span>
                    <span className="meta-value">{customer.joinDate}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CustomerListing;