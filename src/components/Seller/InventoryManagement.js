// InventoryManagement.js
import React from 'react';
import Sidebar from './Common/Sidebar';
import './InventoryManagement.css';

const InventoryManagement = () => {
  const inventory = [
    {
      id: 1,
      name: 'Gaming Laptop XPS 15',
      sku: 'LAP-XPS15-001',
      currentStock: 15,
      minStock: 5,
      maxStock: 50,
      category: 'Electronics',
      supplier: 'Dell Technologies',
      lastRestocked: '2024-02-20',
      status: 'in_stock',
      price: 1299,
      location: 'Warehouse A - Shelf 12',
      reorderPoint: 10
    },
    {
      id: 2,
      name: 'Wireless Gaming Mouse',
      sku: 'ACC-MOUSE-002',
      currentStock: 8,
      minStock: 10,
      maxStock: 100,
      category: 'Accessories',
      supplier: 'Logitech',
      lastRestocked: '2024-02-18',
      status: 'low_stock',
      price: 59,
      location: 'Warehouse A - Shelf 5',
      reorderPoint: 15
    },
    {
      id: 3,
      name: 'Mechanical Keyboard',
      sku: 'ACC-KB-003',
      currentStock: 0,
      minStock: 8,
      maxStock: 75,
      category: 'Accessories',
      supplier: 'Razer Inc',
      lastRestocked: '2024-02-15',
      status: 'out_of_stock',
      price: 129,
      location: 'Warehouse B - Shelf 3',
      reorderPoint: 12
    },
  ];

  return (
    <div className="layout">
      <div className="sidebar-container">
        <Sidebar />
      </div>
      <div className="main-content">
        <h1>Inventory Management</h1>
        
        <div className="inventory-summary">
          <div className="summary-card">
            <h3>Total Products</h3>
            <span className="summary-value">345</span>
          </div>
          <div className="summary-card">
            <h3>Low Stock Items</h3>
            <span className="summary-value warning">24</span>
          </div>
          <div className="summary-card">
            <h3>Out of Stock</h3>
            <span className="summary-value danger">12</span>
          </div>
          <div className="summary-card">
            <h3>Total Value</h3>
            <span className="summary-value">$145,299</span>
          </div>
        </div>

        <div className="search-row">
          <input 
            type="text" 
            placeholder="Search inventory..." 
            className="search-input"
          />
          <div className="view-controls">
            <button className="icon-btn">Export</button>
          
            <button
  className="icon-btn primary"
  onClick={() => window.location.href = '/products/add'}
>
  Add New Item
</button>


          </div>
        </div>

        <div className="inventory-grid">
          {inventory.map(item => (
            <div key={item.id} className="inventory-card">
              <div className="card-header">
                <img 
                  src="/api/placeholder/100/100"
                  alt={item.name} 
                  className="product-img"
                />
                <div className="header-content">
                  <h3>{item.name}</h3>
                  <span className="sku">SKU: {item.sku}</span>
                  <span className={`status-badge ${item.status}`}>
                    {item.status.replace('_', ' ').toUpperCase()}
                  </span>
                </div>
              </div>
              
              <div className="card-body">
                <div className="stock-indicator">
                  <div className="stock-bar">
                    <div 
                      className={`stock-level ${item.status}`}
                      style={{ 
                        width: `${(item.currentStock / item.maxStock) * 100}%`
                      }}
                    ></div>
                  </div>
                  <div className="stock-info">
                    <span>{item.currentStock} in stock</span>
                    <span>Max: {item.maxStock}</span>
                  </div>
                </div>

                <div className="inventory-details">
                  <div className="detail-row">
                    <span className="label">Price:</span>
                    <span className="value">${item.price}</span>
                  </div>
                  <div className="detail-row">
                    <span className="label">Category:</span>
                    <span className="value">{item.category}</span>
                  </div>
                  <div className="detail-row">
                    <span className="label">Supplier:</span>
                    <span className="value">{item.supplier}</span>
                  </div>
                  <div className="detail-row">
                    <span className="label">Location:</span>
                    <span className="value">{item.location}</span>
                  </div>
                </div>

                <div className="card-actions">
                  <button className="action-btn">Update Stock</button>
                  <button className="action-btn">View History</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default InventoryManagement;

