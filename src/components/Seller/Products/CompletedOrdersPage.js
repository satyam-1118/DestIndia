import React, { useState, useEffect, useRef } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import Sidebar from '../Common/Sidebar';
import './CompletedOrdersPage.css';
import axios from 'axios'; // Make sure axios is installed

const CompletedOrdersPage = () => {
  const { orderId } = useParams();
  const [orderData, setOrderData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [orders, setOrders] = useState([]);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [ordersPerPage] = useState(10);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortField, setSortField] = useState('createdAt');
  const [sortDirection, setSortDirection] = useState('desc');
  const navigate = useNavigate();
  const printSectionRef = useRef(null);

  // Format dates properly - declaration in one place only
  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString('en-IN');
  };

  useEffect(() => {
    // Check authentication first
    checkAuthentication();
  }, []);

  useEffect(() => {
    // If authenticated and we have an orderId, fetch that specific order
    if (isAuthenticated && orderId) {
      fetchOrderDetails();
    } 
    // If authenticated but no orderId, fetch all completed orders
    else if (isAuthenticated && !orderId) {
      fetchCompletedOrders();
    }
  }, [isAuthenticated, orderId]);

  // Check if user is authenticated
  const checkAuthentication = () => {
    const token = localStorage.getItem('authToken'); // Adjust based on how you store the token
    
    if (!token) {
      setIsAuthenticated(false);
      setError('You must be logged in to view this page');
      setLoading(false);
      
      // Redirect to login page after a short delay
      setTimeout(() => {
        navigate('/login', { state: { from: window.location.pathname } });
      }, 2000);
      
      return;
    }
    
    // Validate token (optional - you might want to check token expiration or verify with backend)
    try {
      // Here you could check token expiration if it's a JWT
      // const decodedToken = jwt_decode(token);
      // const currentTime = Date.now() / 1000;
      // if (decodedToken.exp < currentTime) {
      //   throw new Error('Token expired');
      // }
      
      setIsAuthenticated(true);
    } catch (err) {
      console.error('Authentication error:', err);
      localStorage.removeItem('authToken'); // Clear invalid token
      setIsAuthenticated(false);
      setError('Your session has expired. Please login again.');
      setLoading(false);
      
      // Redirect to login page after a short delay
      setTimeout(() => {
        navigate('/login', { state: { from: window.location.pathname } });
      }, 2000);
    }
  };

  // Fetch a specific order's details
  const fetchOrderDetails = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const token = localStorage.getItem('authToken');
      
      const response = await axios.get(
        `https://e-commerce-node-js-apis.onrender.com/vendor/order/completed`,
        {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        }
      );
      
      setOrderData(response.data.data);
      setLoading(false);
    } catch (err) {
      console.error('Error fetching order details:', err);
      
      if (err.response && err.response.status === 401) {
        setError('Your session has expired. Please login again.');
        setIsAuthenticated(false);
        localStorage.removeItem('authToken');
        
        setTimeout(() => {
          navigate('/login', { state: { from: window.location.pathname } });
        }, 2000);
      } else {
        setError('Failed to load order details. Please try again later.');
      }
      
      setLoading(false);
    }
  };

  // Fetch all completed orders
  const fetchCompletedOrders = async () => {
    setLoading(true);
    setError(null);

    try {
      const token = localStorage.getItem('authToken');
      
      const response = await axios.get(
        'https://e-commerce-node-js-apis.onrender.com/vendor/order/completeorders',
        {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        }
      );

      setOrders(response.data.data || []);
      setLoading(false);
    } catch (err) {
      console.error('Error fetching completed orders:', err);
      
      if (err.response && err.response.status === 401) {
        setError('Your session has expired. Please login again.');
        setIsAuthenticated(false);
        localStorage.removeItem('authToken');
        
        setTimeout(() => {
          navigate('/login', { state: { from: window.location.pathname } });
        }, 2000);
      } else {
        setError('Failed to load completed orders. Please try again later.');
      }
      
      setLoading(false);
    }
  };
  
  // Handle print functionality
  const handlePrint = () => {
    // Store the current page title
    const originalTitle = document.title;
    
    // Set a new title for the print
    document.title = `Completed Order-${orderData?.orderNumber || orderId}`;
    
    // Add a print-only stylesheet temporarily
    const style = document.createElement('style');
    style.innerHTML = `
      @media print {
        body * {
          visibility: hidden;
        }
        .printable-content, .printable-content * {
          visibility: visible;
        }
        .printable-content {
          position: absolute;
          left: 0;
          top: 0;
          width: 100%;
        }
        .no-print {
          display: none !important;
        }
      }
    `;
    document.head.appendChild(style);
    
    // Print the document
    window.print();
    
    // Remove the style element and restore title after printing
    setTimeout(() => {
      document.head.removeChild(style);
      document.title = originalTitle;
    }, 1000);
  };

  // Calculate total amount
  const calculateTotal = (order) => {
    if (order.total || order.totalAmount) {
      return (order.total || order.totalAmount).toLocaleString('en-IN');
    }
    return 'N/A';
  };

  // Handle search
  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1); // Reset to first page when searching
  };

  // Handle sorting
  const handleSort = (field) => {
    if (sortField === field) {
      // Toggle direction if clicking the same field
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      // Default to descending for a new field
      setSortField(field);
      setSortDirection('desc');
    }
  };

  // Filter orders based on search term
  const filteredOrders = orders.filter(order => {
    const searchTermLower = searchTerm.toLowerCase();
    return (
      (order.orderNumber && order.orderNumber.toLowerCase().includes(searchTermLower)) ||
      (order._id && order._id.toLowerCase().includes(searchTermLower)) ||
      (order.user && order.user.name && order.user.name.toLowerCase().includes(searchTermLower)) ||
      (order.customerName && order.customerName.toLowerCase().includes(searchTermLower))
    );
  });

  // Sort filtered orders
  const sortedOrders = [...filteredOrders].sort((a, b) => {
    // Make sure we handle potentially undefined values
    const aValue = a[sortField] || '';
    const bValue = b[sortField] || '';
    
    if (sortField === 'date' || sortField === 'deliveryDate' || sortField === 'createdAt' || sortField === 'updatedAt') {
      const aDate = new Date(aValue);
      const bDate = new Date(bValue);
      return sortDirection === 'asc' ? aDate - bDate : bDate - aDate;
    }
    
    if (typeof aValue === 'number' && typeof bValue === 'number') {
      return sortDirection === 'asc' ? aValue - bValue : bValue - aValue;
    }
    
    // String comparison
    const aString = String(aValue).toLowerCase();
    const bString = String(bValue).toLowerCase();
    return sortDirection === 'asc' 
      ? aString.localeCompare(bString) 
      : bString.localeCompare(aString);
  });

  // Pagination logic
  const indexOfLastOrder = currentPage * ordersPerPage;
  const indexOfFirstOrder = indexOfLastOrder - ordersPerPage;
  const currentOrders = sortedOrders.slice(indexOfFirstOrder, indexOfLastOrder);
  const totalPages = Math.ceil(sortedOrders.length / ordersPerPage);

  // Pagination controls
  const paginate = (pageNumber) => setCurrentPage(pageNumber);
  const nextPage = () => setCurrentPage(prev => Math.min(prev + 1, totalPages));
  const prevPage = () => setCurrentPage(prev => Math.max(prev - 1, 1));

  // Display loading state
  if (loading) {
    return (
      <div className="page-container">
        <div className="sidebar-wrapper">
          <Sidebar />
        </div>
        
        <div className="main-content">
          <div className="order-details-container loading">
            <div className="loading-spinner"></div>
            <p>Loading {orderId ? 'order details' : 'completed orders'}...</p>
          </div>
        </div>
      </div>
    );
  }

  // Display error state
  if (error) {
    return (
      <div className="page-container">
        <div className="sidebar-wrapper">
          <Sidebar />
        </div>
        
        <div className="main-content">
          <div className="order-details-container error">
            <div className="error-icon">⚠️</div>
            <p>{error}</p>
            {error.includes('logged in') || error.includes('session') ? (
              <button 
                onClick={() => navigate('/login')} 
                className="btn-login"
              >
                Go to Login
              </button>
            ) : (
              orderId ? (
                <Link to="/orders/completed" className="btn-back">
                  Back to Completed Orders
                </Link>
              ) : (
                <button onClick={fetchCompletedOrders} className="btn-retry">
                  Retry
                </button>
              )
            )}
          </div>
        </div>
      </div>
    );
  }

  // If viewing a specific order but no data found
  if (orderId && !orderData) {
    return (
      <div className="page-container">
        <div className="sidebar-wrapper">
          <Sidebar />
        </div>
        
        <div className="main-content">
          <div className="order-details-container error">
            <div className="error-icon">⚠️</div>
            <p>Order not found or you don't have permission to view it.</p>
            <Link to="/orders/completed" className="btn-back">
              Back to Completed Orders
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // If we have an orderId, show order details
  if (orderId) {
    return (
      <div className="page-container">
        <div className="sidebar-wrapper">
          <Sidebar />
        </div>
        
        <div className="main-content">
          <div className="order-details-container">
            <div ref={printSectionRef} className="printable-content">
              <div className="order-header">
                <div className="order-header-left">
                  <h2>Completed Order #{orderData.orderNumber || orderData._id}</h2>
                  <div className="order-date">
                    <span>Placed on: {formatDate(orderData.createdAt || orderData.date)}</span>
                    <span> | Delivered on: {formatDate(orderData.deliveryDate || orderData.updatedAt)}</span>
                  </div>
                </div>
                <div className="order-header-right">
                  <div className={`order-status status-${(orderData.orderStatus || orderData.status || '').toLowerCase()}`}>
                    {orderData.orderStatus || orderData.status || 'Completed'}
                  </div>
                  <div className={`payment-status status-${(orderData.paymentStatus || '').toLowerCase()}`}>
                    {orderData.paymentStatus || 'Paid'}
                  </div>
                  <Link to="/orders/completed" className="btn-back no-print">
                    Back to Completed Orders
                  </Link>
                </div>
              </div>

              <div className="completion-banner">
                <div className="check-icon">✓</div>
                <div className="banner-text">
                  <h3>Order Successfully Completed</h3>
                  <p>This order was delivered on {formatDate(orderData.deliveryDate || orderData.updatedAt)}</p>
                </div>
              </div>

              <div className="order-grid">
                <div className="order-card customer-info">
                  <h3>Customer Information</h3>
                  <div className="customer-details">
                    <p><strong>Name:</strong> {orderData.user?.name || orderData.customerName || 'N/A'}</p>
                    <p><strong>Email:</strong> {orderData.user?.email || orderData.customerEmail || 'N/A'}</p>
                    <p><strong>Phone:</strong> {orderData.user?.phone || orderData.customerPhone || 'N/A'}</p>
                  </div>
                </div>

                <div className="order-card shipping-info">
                  <h3>Shipping Address</h3>
                  <address>
                    {orderData.shippingAddress?.street || orderData.address?.street || 'N/A'}<br />
                    {orderData.shippingAddress?.city || orderData.address?.city || 'N/A'}, {orderData.shippingAddress?.state || orderData.address?.state || 'N/A'} {orderData.shippingAddress?.zipCode || orderData.address?.pincode || 'N/A'}<br />
                    {orderData.shippingAddress?.country || orderData.address?.country || 'India'}
                  </address>
                  <p><strong>Delivered by:</strong> {orderData.deliveredBy || 'Shipping Partner'}</p>
                  <p><strong>Tracking #:</strong> {orderData.trackingNumber || orderData.trackingId || 'N/A'}</p>
                </div>

                <div className="order-card payment-info">
                  <h3>Payment Information</h3>
                  <p><strong>Method:</strong> {orderData.paymentMethod || 'Online Payment'}</p>
                  <p><strong>Status:</strong> {orderData.paymentStatus || 'Paid'}</p>
                  <p><strong>Transaction ID:</strong> {orderData.transactionId || `TXN-${orderData._id?.substring(0, 8)}` || 'N/A'}</p>
                  <p><strong>Payment Date:</strong> {formatDate(orderData.createdAt || orderData.date)}</p>
                </div>

                <div className="order-card feedback-info">
                  <h3>Customer Feedback</h3>
                  <div className="rating">
                    <p><strong>Rating:</strong> {orderData.rating || 'N/A'}/5</p>
                    <div className="stars">
                      {[...Array(5)].map((_, index) => (
                        <span key={index} className={index < (orderData.rating || 0) ? "star filled" : "star"}>★</span>
                      ))}
                    </div>
                  </div>
                  <div className="feedback-text">
                    <p><strong>Comments:</strong></p>
                    <p>{orderData.feedback || orderData.review || "No feedback provided."}</p>
                  </div>
                </div>
              </div>

              <div className="order-card order-items">
                <h3>Order Items</h3>
                <table className="items-table">
                  <thead>
                    <tr>
                      <th>Product</th>
                      <th>SKU</th>
                      <th>Price</th>
                      <th>Quantity</th>
                      <th>Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    {(orderData.items || orderData.products || []).map((item, index) => (
                      <tr key={item._id || item.id || index}>
                        <td className="product-cell">
                          <div className="product-info">
                            <div className="product-image">
                              <img src={item.image || item.productImage || `/images/default-product.jpg`} alt={item.productName || item.name} />
                            </div>
                            <div className="product-name">{item.productName || item.name}</div>
                          </div>
                        </td>
                        <td>{item.sku || item.productId || 'N/A'}</td>
                        <td>₹{(item.price || 0).toLocaleString('en-IN')}</td>
                        <td>{item.quantity || 1}</td>
                        <td>₹{((item.price || 0) * (item.quantity || 1)).toLocaleString('en-IN')}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="order-summary-container">
                <div className="order-card order-notes">
                  <h3>Order Notes</h3>
                  <p>{orderData.notes || orderData.orderNotes || "No notes for this order."}</p>
                </div>

                <div className="order-card order-summary">
                  <h3>Order Summary</h3>
                  <div className="summary-row">
                    <span>Subtotal:</span>
                    <span>₹{(orderData.subtotal || orderData.subTotal || 0).toLocaleString('en-IN')}</span>
                  </div>
                  <div className="summary-row">
                    <span>Shipping:</span>
                    <span>₹{(orderData.shipping || orderData.shippingCost || 0).toLocaleString('en-IN')}</span>
                  </div>
                  <div className="summary-row">
                    <span>Tax:</span>
                    <span>₹{(orderData.tax || orderData.taxAmount || 0).toLocaleString('en-IN')}</span>
                  </div>
                  {(orderData.discount > 0 || orderData.discountAmount > 0) && (
                    <div className="summary-row discount">
                      <span>Discount:</span>
                      <span>-₹{(orderData.discount || orderData.discountAmount || 0).toLocaleString('en-IN')}</span>
                    </div>
                  )}
                  <div className="summary-row total">
                    <span>Total:</span>
                    <span>₹{(orderData.total || orderData.totalAmount || 0).toLocaleString('en-IN')}</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="order-actions no-print">
              <button className="btn-print-order" onClick={handlePrint}>Print Order</button>
            </div>
          </div>
        </div>
      </div>
    );
  }
  
  // If no orderId, show the list of completed orders
  return (
    <div className="page-container">
      <div className="sidebar-wrapper">
        <Sidebar />
      </div>
      <div className="main-content">
        <div className="orders-list-container">
          <div className="orders-header">
            <h2>Completed Orders</h2>
            <div className="orders-actions">
              <div className="search-container">
                <input
                  type="text"
                  placeholder="Search orders..."
                  value={searchTerm}
                  onChange={handleSearch}
                  className="search-input"
                />
              </div>
              <button onClick={fetchCompletedOrders} className="btn-refresh">
                Refresh
              </button>
            </div>
          </div>

          {filteredOrders.length === 0 ? (
            <div className="no-orders">
              <p>No completed orders found.</p>
            </div>
          ) : (
            <>
              <div className="orders-table-container">
                <table className="orders-table">
                  <thead>
                    <tr>
                      <th onClick={() => handleSort('orderNumber')}>
                        Order ID {sortField === 'orderNumber' && (sortDirection === 'asc' ? '↑' : '↓')}
                      </th>
                      <th onClick={() => handleSort('createdAt')}>
                        Date {sortField === 'createdAt' && (sortDirection === 'asc' ? '↑' : '↓')}
                      </th>
                      <th onClick={() => handleSort('user.name')}>
                        Customer {sortField === 'user.name' && (sortDirection === 'asc' ? '↑' : '↓')}
                      </th>
                      <th onClick={() => handleSort('totalAmount')}>
                        Total {sortField === 'totalAmount' && (sortDirection === 'asc' ? '↑' : '↓')}
                      </th>
                      <th onClick={() => handleSort('paymentStatus')}>
                        Payment {sortField === 'paymentStatus' && (sortDirection === 'asc' ? '↑' : '↓')}
                      </th>
                      <th onClick={() => handleSort('updatedAt')}>
                        Delivery Date {sortField === 'updatedAt' && (sortDirection === 'asc' ? '↑' : '↓')}
                      </th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {currentOrders.map((order) => (
                      <tr key={order._id}>
                        <td>
                          <Link to={`/orders/completed/${order._id}`} className="order-link">
                            #{order.orderNumber || order._id.substring(0, 8)}
                          </Link>
                        </td>
                        <td>{formatDate(order.createdAt || order.date)}</td>
                        <td>{order.user?.name || order.customerName || 'N/A'}</td>
                        <td>₹{calculateTotal(order)}</td>
                        <td>
                          <span className={`payment-badge ${order.paymentStatus?.toLowerCase() || 'paid'}`}>
                            {order.paymentStatus || 'Paid'}
                          </span>
                        </td>
                        <td>{formatDate(order.deliveryDate || order.updatedAt)}</td>
                        <td>
                          <div className="action-buttons">
                            <Link to={`/orders/completed/${order._id}`} className="btn-view">
                              View
                            </Link>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="pagination">
                  <button 
                    onClick={prevPage} 
                    disabled={currentPage === 1}
                    className="pagination-button"
                  >
                    Previous
                  </button>
                  
                  <div className="pagination-numbers">
                    {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                      let pageNum;
                      if (totalPages <= 5) {
                        pageNum = i + 1;
                      } else if (currentPage <= 3) {
                        pageNum = i + 1;
                      } else if (currentPage >= totalPages - 2) {
                        pageNum = totalPages - 4 + i;
                      } else {
                        pageNum = currentPage - 2 + i;
                      }
                      
                      return (
                        <button
                          key={pageNum}
                          onClick={() => paginate(pageNum)}
                          className={`pagination-number ${currentPage === pageNum ? 'active' : ''}`}
                        >
                          {pageNum}
                        </button>
                      );
                    })}
                  </div>
                  
                  <button 
                    onClick={nextPage} 
                    disabled={currentPage === totalPages}
                    className="pagination-button"
                  >
                    Next
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default CompletedOrdersPage;