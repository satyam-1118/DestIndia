
import React, { useState, useEffect, useRef } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import Sidebar from '../Common/Sidebar';
import './PendingOrdersPage.css';
import axios from 'axios'; // Make sure axios is installed

const PendingOrderDetailsPage = () => {
  const { orderId } = useParams();
  const [orderData, setOrderData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isStatusModalOpen, setIsStatusModalOpen] = useState(false);
  const [newStatus, setNewStatus] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(null);
  const [pendingOrders, setPendingOrders] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('date');
  const [sortOrder, setSortOrder] = useState('desc');
  const printSectionRef = useRef(null);
  
  // Function to get auth token from localStorage
  const getAuthToken = () => {
    return localStorage.getItem('authToken');
  };

  // Check authentication status
  useEffect(() => {
    const checkAuth = async () => {
      const token = getAuthToken();
      
      if (!token) {
        setIsAuthenticated(false);
        return;
      }
      
      try {
        // Validate the token - replace with your actual auth validation endpoint
        await axios.get('https://e-commerce-node-js-apis.onrender.com/vendor/order/pending', {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });
        
        setIsAuthenticated(true);
      } catch (err) {
        console.error('Authentication failed:', err);
        setIsAuthenticated(false);
        // Optionally clear invalid token
        localStorage.removeItem('authToken');
      }
    };
    
    checkAuth();
  }, []);
  
  // Fetch pending orders list or specific order details
  useEffect(() => {
    // Skip if not authenticated
    if (isAuthenticated === null) return; // Still checking auth
    if (isAuthenticated === false) return; // Not authenticated
    
    const fetchOrders = async () => {
      setLoading(true);
      setError(null);
      
      try {
        // Get the auth token
        const token = getAuthToken();
        
        // Fetch the list of pending orders
        const response = await axios.get('https://e-commerce-node-js-apis.onrender.com/vendor/order/pending', {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });
        
        // Get the orders list
        const ordersList = response.data.pendingOrders || [];
        setPendingOrders(ordersList);
        
        // If we're on the details page (orderId exists), find the specific order
        if (orderId) {
          const foundOrder = ordersList.find(order => order._id === orderId || order.id === orderId);
          
          if (foundOrder) {
            // Transform API data to match your component's expected format
            const formattedOrder = {
              id: foundOrder._id || foundOrder.id,
              orderNumber: foundOrder.orderNumber || `ORD-${foundOrder._id || foundOrder.id}`,
              date: foundOrder.createdAt || foundOrder.date,
              status: foundOrder.status || "Pending",
              paymentStatus: foundOrder.paymentStatus || "Unpaid",
              paymentMethod: foundOrder.paymentMethod || "Cash on Delivery",
              customerName: foundOrder.customerName || foundOrder.customer?.name || "N/A",
              customerEmail: foundOrder.customerEmail || foundOrder.customer?.email || "N/A",
              customerPhone: foundOrder.customerPhone || foundOrder.customer?.phone || "N/A",
              shippingAddress: foundOrder.shippingAddress || {
                street: "N/A",
                city: "N/A",
                state: "N/A",
                zipCode: "N/A",
                country: "N/A"
              },
              billingAddress: foundOrder.billingAddress || foundOrder.shippingAddress || {
                street: "N/A",
                city: "N/A",
                state: "N/A",
                zipCode: "N/A",
                country: "N/A"
              },
              items: foundOrder.items || foundOrder.products || [],
              subtotal: foundOrder.subtotal,
              tax: foundOrder.tax,
              shipping: foundOrder.shippingCost,
              discount: foundOrder.discount || 0,
              total: foundOrder.totalAmount,
              notes: foundOrder.notes || "No notes available.",
              estimatedDelivery: foundOrder.estimatedDelivery || foundOrder.expectedDeliveryDate,
              pendingAction: foundOrder.pendingAction || "Payment confirmation"
            };
            
            setOrderData(formattedOrder);
          } else {
            throw new Error(`Order with ID ${orderId} not found`);
          }
        }
      } catch (err) {
        console.error('Error fetching order data:', err);
        setError(err.message || 'Failed to fetch order data');
        
        // Handle unauthorized errors (token expired or invalid)
        if (err.response && (err.response.status === 401 || err.response.status === 403)) {
          setIsAuthenticated(false);
          localStorage.removeItem('authToken');
        }
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [orderId, isAuthenticated]);
  
  // Handle order status update
  const handleUpdateStatus = () => {
    setIsStatusModalOpen(true);
    setNewStatus(orderData?.status || '');
  };
  
  const handleStatusChange = (e) => {
    setNewStatus(e.target.value);
  };
  
  const submitStatusUpdate = async () => {
    try {
      const token = getAuthToken();
      
      // Update the status via API
      await axios.put(`https://e-commerce-node-js-apis.onrender.com/vendor/order/pending`, {
        status: newStatus
      }, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });
      
      // Update local state
      setOrderData({
        ...orderData,
        status: newStatus
      });
      
      // Close modal
      setIsStatusModalOpen(false);
      
      // Show success notification (in a real app, this would be a proper toast)
      alert(`Order status updated to: ${newStatus}`);
      
    } catch (err) {
      console.error('Error updating order status:', err);
      
      // Handle unauthorized errors
      if (err.response && (err.response.status === 401 || err.response.status === 403)) {
        setIsAuthenticated(false);
        localStorage.removeItem('authToken');
        alert('Your session has expired. Please log in again.');
      } else {
        alert(`Failed to update status: ${err.message || 'Unknown error'}`);
      }
    }
  };
  
  const closeStatusModal = () => {
    setIsStatusModalOpen(false);
  };
  
  // Handle print functionality
  const handlePrint = () => {
    // Store the current page title
    const originalTitle = document.title;
    
    // Set a new title for the print
    document.title = `Pending Order-${orderData?.orderNumber}`;
    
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
  
  // Handle search input change
  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
  };

  // Handle sort change
  const handleSortChange = (newSortBy) => {
    if (sortBy === newSortBy) {
      // If clicking the same column, toggle sort order
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      // If clicking a different column, set it as the new sort column
      setSortBy(newSortBy);
      setSortOrder('asc');
    }
  };

  // Format date for display
  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString('en-IN');
  };
  
  // Filter and sort orders for the listing view
  const filteredOrders = pendingOrders.filter(order => {
    const searchLower = searchTerm.toLowerCase();
    return (
      (order.orderNumber && order.orderNumber.toLowerCase().includes(searchLower)) ||
      (order.customerName && order.customerName.toLowerCase().includes(searchLower)) ||
      (order.customerEmail && order.customerEmail.toLowerCase().includes(searchLower)) ||
      (order.status && order.status.toLowerCase().includes(searchLower))
    );
  });

  const sortedOrders = [...filteredOrders].sort((a, b) => {
    let aValue, bValue;
    
    // Determine which field to sort by
    switch (sortBy) {
      case 'orderNumber':
        aValue = a.orderNumber || '';
        bValue = b.orderNumber || '';
        break;
      case 'customerName':
        aValue = a.customerName || '';
        bValue = b.customerName || '';
        break;
      case 'status':
        aValue = a.status || '';
        bValue = b.status || '';
        break;
      case 'total':
        aValue = a.totalAmount || 0;
        bValue = b.totalAmount || 0;
        break;
      case 'date':
      default:
        aValue = new Date(a.createdAt || a.date || 0).getTime();
        bValue = new Date(b.createdAt || b.date || 0).getTime();
    }
    
    // Apply sort order
    if (sortOrder === 'asc') {
      return aValue > bValue ? 1 : -1;
    } else {
      return aValue < bValue ? 1 : -1;
    }
  });

  // Redirect to login if not authenticated
  if (isAuthenticated === false) {
    // You can replace this with your login page path
    return <Navigate to="/login" replace state={{ from: window.location.pathname }} />;
  }
  
  // Render loading state while checking authentication or loading data
  if (isAuthenticated === null || loading) {
    return (
      <div className="page-container">
        <div className="sidebar-wrapper">
          <Sidebar />
        </div>
        
        <div className="main-content">
          <div className="order-details-container loading">
            <div className="loading-spinner"></div>
            <p>Loading...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="page-container">
        <div className="sidebar-wrapper">
          <Sidebar />
        </div>
        
        <div className="main-content">
          <div className="order-details-container error">
            <div className="error-icon">⚠️</div>
            <h3>Error Loading Data</h3>
            <p>{error}</p>
            <Link to="/orders/pending" className="btn-back">
              Back to Pending Orders
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // Render order details or orders list based on whether orderId exists
  return (
    <div className="page-container">
      <div className="sidebar-wrapper">
        <Sidebar />
      </div>
      
      <div className="main-content">
        {orderId ? (
          // Order Details View
          <div className="order-details-container">
            <div ref={printSectionRef} className="printable-content">
              <div className="order-header">
                <div className="order-header-left">
                  <h2>Pending Order #{orderData.orderNumber}</h2>
                  <div className="order-date">
                    <span>Placed on: {new Date(orderData.date).toLocaleDateString('en-IN')}</span>
                  </div>
                </div>
                <div className="order-header-right">
                  <div className={`order-status status-${orderData.status.toLowerCase()}`}>
                    {orderData.status}
                  </div>
                  <div className={`payment-status status-${orderData.paymentStatus.toLowerCase()}`}>
                    {orderData.paymentStatus}
                  </div>
                  <Link to="/orders/pending" className="btn-back no-print">
                    Back to Pending Orders
                  </Link>
                </div>
              </div>

              <div className="pending-alert">
                <div className="alert-icon">⚠️</div>
                <div className="alert-content">
                  <h3>Pending Action Required</h3>
                  <p>{orderData.pendingAction}</p>
                </div>
              </div>

              <div className="order-grid">
                <div className="order-card customer-info">
                  <h3>Customer Information</h3>
                  <div className="customer-details">
                    <p><strong>Name:</strong> {orderData.customerName}</p>
                    <p><strong>Email:</strong> {orderData.customerEmail}</p>
                    <p><strong>Phone:</strong> {orderData.customerPhone}</p>
                  </div>
                </div>

                <div className="order-card shipping-info">
                  <h3>Shipping Address</h3>
                  <address>
                    {orderData.shippingAddress.street}<br />
                    {orderData.shippingAddress.city}, {orderData.shippingAddress.state} {orderData.shippingAddress.zipCode}<br />
                    {orderData.shippingAddress.country}
                  </address>
                  <p className="delivery-estimate"><strong>Estimated Delivery:</strong> {new Date(orderData.estimatedDelivery).toLocaleDateString('en-IN')}</p>
                </div>

                <div className="order-card payment-info">
                  <h3>Payment Information</h3>
                  <p><strong>Method:</strong> {orderData.paymentMethod}</p>
                  <p><strong>Status:</strong> {orderData.paymentStatus}</p>
                  {orderData.paymentStatus === 'Unpaid' && (
                    <button className="btn-collect-payment">Collect Payment</button>
                  )}
                </div>

                <div className="order-card order-timeline">
                  <h3>Order Timeline</h3>
                  <ul className="timeline">
                    <li className="timeline-item completed">
                      <div className="timeline-marker"></div>
                      <div className="timeline-content">
                        <h4>Order Placed</h4>
                        <p>{new Date(orderData.date).toLocaleDateString('en-IN')}</p>
                      </div>
                    </li>
                    <li className={`timeline-item ${orderData.status === 'Processing' ? 'active' : (orderData.status === 'Shipped' || orderData.status === 'Delivered' ? 'completed' : '')}`}>
                      <div className="timeline-marker"></div>
                      <div className="timeline-content">
                        <h4>Processing</h4>
                        <p>{orderData.status === 'Processing' ? 'In progress' : (orderData.status === 'Shipped' || orderData.status === 'Delivered' ? 'Completed' : 'Awaiting')}</p>
                      </div>
                    </li>
                    <li className={`timeline-item ${orderData.status === 'Shipped' ? 'active' : (orderData.status === 'Delivered' ? 'completed' : '')}`}>
                      <div className="timeline-marker"></div>
                      <div className="timeline-content">
                        <h4>Shipping</h4>
                        <p>{orderData.status === 'Shipped' ? 'In transit' : (orderData.status === 'Delivered' ? 'Completed' : 'Not started')}</p>
                      </div>
                    </li>
                    <li className={`timeline-item ${orderData.status === 'Delivered' ? 'active' : ''}`}>
                      <div className="timeline-marker"></div>
                      <div className="timeline-content">
                        <h4>Delivery</h4>
                        <p>{orderData.status === 'Delivered' ? 'Completed' : `Estimated: ${new Date(orderData.estimatedDelivery).toLocaleDateString('en-IN')}`}</p>
                      </div>
                    </li>
                  </ul>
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
                    {orderData.items.map(item => (
                      <tr key={item.id || item._id || item.productId}>
                        <td className="product-cell">
                          <div className="product-info">
                            <div className="product-image">
                              <img src={item.image || `/images/placeholder.jpg`} alt={item.productName || item.name} />
                            </div>
                            <div className="product-name">{item.productName || item.name}</div>
                          </div>
                        </td>
                        <td>{item.sku || 'N/A'}</td>
                        <td>₹{(item.price || 0).toLocaleString('en-IN')}</td>
                        <td>{item.quantity}</td>
                        <td>₹{((item.price || 0) * (item.quantity || 1)).toLocaleString('en-IN')}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="order-summary-container">
                <div className="order-card order-notes">
                  <h3>Order Notes</h3>
                  <p>{orderData.notes || "No notes for this order."}</p>
                </div>

                <div className="order-card order-summary">
                  <h3>Order Summary</h3>
                  <div className="summary-row">
                    <span>Subtotal:</span>
                    <span>₹{(orderData.subtotal || 0).toLocaleString('en-IN')}</span>
                  </div>
                  <div className="summary-row">
                    <span>Shipping:</span>
                    <span>₹{(orderData.shipping || 0).toLocaleString('en-IN')}</span>
                  </div>
                  <div className="summary-row">
                    <span>Tax:</span>
                    <span>₹{(orderData.tax || 0).toLocaleString('en-IN')}</span>
                  </div>
                  {orderData.discount > 0 && (
                    <div className="summary-row discount">
                      <span>Discount:</span>
                      <span>-₹{(orderData.discount || 0).toLocaleString('en-IN')}</span>
                    </div>
                  )}
                  <div className="summary-row total">
                    <span>Total:</span>
                    <span>₹{(orderData.total || 0).toLocaleString('en-IN')}</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="order-actions no-print">
              <button className="btn-update-status" onClick={handleUpdateStatus}>Update Status</button>
              <button className="btn-print-order" onClick={handlePrint}>Print Order</button>
            </div>
            
            {/* Status Update Modal */}
            {isStatusModalOpen && (
              <div className="status-modal-overlay">
                <div className="status-modal">
                  <h3>Update Order Status</h3>
                  <div className="status-form">
                    <div className="form-group">
                      <label htmlFor="orderStatus">New Status:</label>
                      <select 
                        id="orderStatus" 
                        value={newStatus} 
                        onChange={handleStatusChange}
                        className="form-control"
                      >
                        <option value="Pending">Pending</option>
                        <option value="Processing">Processing</option>
                        <option value="Shipped">Shipped</option>
                        <option value="Delivered">Delivered</option>
                        <option value="Cancelled">Cancelled</option>
                      </select>
                    </div>
                    <div className="status-modal-actions">
                      <button className="btn-cancel" onClick={closeStatusModal}>Cancel</button>
                      <button className="btn-update" onClick={submitStatusUpdate}>Update</button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        ) : (
          // Orders Listing View
          <div className="pending-orders-container">
            <div className="page-header">
              <h2>Pending Orders</h2>
              <p>Manage all orders requiring your attention</p>
            </div>
            
            <div className="orders-actions">
              <div className="search-container">
                <input
                  type="text"
                  placeholder="Search orders..."
                  value={searchTerm}
                  onChange={handleSearchChange}
                  className="search-input"
                />
                <span className="search-icon">🔍</span>
              </div>
            </div>
            
            {sortedOrders.length === 0 ? (
              <div className="no-orders">
                <div className="no-data-icon">📭</div>
                <h3>No Pending Orders</h3>
                <p>There are no pending orders at the moment.</p>
              </div>
            ) : (
              <div className="orders-table-container">
                <table className="orders-table">
                  <thead>
                    <tr>
                      <th onClick={() => handleSortChange('orderNumber')}>
                        Order ID
                        {sortBy === 'orderNumber' && (
                          <span className="sort-indicator">{sortOrder === 'asc' ? ' ↑' : ' ↓'}</span>
                        )}
                      </th>
                      <th onClick={() => handleSortChange('date')}>
                        Date
                        {sortBy === 'date' && (
                          <span className="sort-indicator">{sortOrder === 'asc' ? ' ↑' : ' ↓'}</span>
                        )}
                      </th>
                      <th onClick={() => handleSortChange('customerName')}>
                        Customer
                        {sortBy === 'customerName' && (
                          <span className="sort-indicator">{sortOrder === 'asc' ? ' ↑' : ' ↓'}</span>
                        )}
                      </th>
                      <th onClick={() => handleSortChange('status')}>
                        Status
                        {sortBy === 'status' && (
                          <span className="sort-indicator">{sortOrder === 'asc' ? ' ↑' : ' ↓'}</span>
                        )}
                      </th>
                      <th onClick={() => handleSortChange('total')}>
                        Total
                        {sortBy === 'total' && (
                          <span className="sort-indicator">{sortOrder === 'asc' ? ' ↑' : ' ↓'}</span>
                        )}
                      </th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {sortedOrders.map(order => (
                      <tr key={order._id || order.id}>
                        <td>
                          <Link to={`/orders/pending/${order._id || order.id}`} className="order-link">
                            {order.orderNumber || `ORD-${order._id || order.id}`}
                          </Link>
                        </td>
                        <td>{formatDate(order.createdAt || order.date)}</td>
                        <td>
                          <div className="customer-cell">
                            <div className="customer-name">{order.customerName || 'N/A'}</div>
                            <div className="customer-email">{order.customerEmail || 'N/A'}</div>
                          </div>
                        </td>
                        <td>
                          <span className={`status-badge status-${(order.status || '').toLowerCase()}`}>
                            {order.status || 'Pending'}
                          </span>
                        </td>
                        <td className="total-cell">₹{(order.totalAmount || 0).toLocaleString('en-IN')}</td>
                        <td>
                          <div className="action-buttons">
                            <Link to={`/orders/pending/${order._id || order.id}`} className="btn-view" title="View Details">
                              👁️
                            </Link>
                            <button className="btn-process" title="Process Order">
                              ⚙️
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default PendingOrderDetailsPage;
