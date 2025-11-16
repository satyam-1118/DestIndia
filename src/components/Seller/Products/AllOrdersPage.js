import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Sidebar from '../Common/Sidebar';
import './AllOrdersPAge.css';

const AllOrdersPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  useEffect(() => {
    // Define the mock orders to use since backend API is not available yet
    const mockOrders = [
      {
        id: '1001',
        productName: 'Gaming Laptop XPS 15',
        category: 'Electronics',
        price: 1299,
        stock: 15,
        sales: 124,
        added: '2024-02-20',
        status: 'Active',
        image: '/images/laptop.jpg'
      },
      {
        id: '1002',
        productName: 'Wireless Gaming Mouse',
        category: 'Electronics',
        price: 59,
        stock: 45,
        sales: 89,
        added: '2024-02-18',
        status: 'Active',
        image: '/images/mouse.jpg'
      },
      {
        id: '1003',
        productName: 'Mechanical Keyboard',
        category: 'Electronics',
        price: 129,
        stock: 0,
        sales: 67,
        added: '2024-02-15',
        status: 'Out Of Stock',
        image: '/images/keyboard.jpg'
      }
    ];

    // Load mock data immediately since API is not yet available
    setOrders(mockOrders);
    setLoading(false);
    
    // UNCOMMENT THIS SECTION WHEN YOUR BACKEND API IS READY
    
    const fetchOrders = async () => {
      setLoading(true);
      
      try {
        // Configure your API endpoint here
        const apiUrl = process.env.REACT_APP_API_URL || 'http://your-backend-url';
        const response = await fetch(`${apiUrl}/vendor/order/all`, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            // Include auth token if needed
            // 'Authorization': `Bearer ${localStorage.getItem('token')}`
          },
        });
        
        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }
        
        const data = await response.json();
        setOrders(data);
        setError(null);
      } catch (error) {
        console.error('Error fetching orders:', error);
        setOrders([]);
        setError('Failed to load orders. Please try again later.');
      } finally {
        setLoading(false);
      }
    };
    
    fetchOrders();
    
  }, []);

  // Filter orders based on search term
  const filteredOrders = orders.filter(order => 
    order.productName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    order.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Handle search input change
  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
  };

  return (
    <div className="page-container">
      <div className="sidebar-wrapper">
        <Sidebar />
      </div>
      
      <div className="main-content">
        <div className="orders-container">
          <h2>All Orders</h2>
          
          <div className="orders-controls">
            <div className="search-container">
              <input 
                type="text" 
                placeholder="Search products..." 
                value={searchTerm}
                onChange={handleSearchChange}
                className="search-input"
              />
            </div>
            <button className="filter-button">Filter</button>
          </div>
          
          {loading ? (
            <div className="loading-indicator">
              <p>Loading orders...</p>
            </div>
          ) : error ? (
            <div className="error-message">
              <p>{error}</p>
            </div>
          ) : (
            <div className="orders-grid">
              {filteredOrders.length > 0 ? (
                filteredOrders.map(order => (
                  <Link to={`/orders/${order.id}`} className="order-card" key={order.id}>
                    <div className="order-image">
                      <img src={order.image} alt={order.productName} />
                    </div>
                    <div className="order-details">
                      <h3>{order.productName}</h3>
                      <p className="order-category">{order.category}</p>
                      <div className="order-price">₹{order.price}</div>
                      
                      <div className="order-meta">
                        <div className="order-stock">
                          <span className="meta-label">Stock:</span> {order.stock}
                        </div>
                        <div className="order-sales">
                          <span className="meta-label">Sales:</span> {order.sales}
                        </div>
                      </div>
                      
                      <div className="order-footer">
                        <div className="order-added">
                          Added: {new Date(order.added).toLocaleDateString('en-IN')}
                        </div>
                        <div className={`order-status status-${order.status.toLowerCase().replace(/\s+/g, '-')}`}>
                          {order.status}
                        </div>
                      </div>
                    </div>
                  </Link>
                ))
              ) : (
                <div className="no-orders">
                  <p>No orders found matching your search.</p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AllOrdersPage;