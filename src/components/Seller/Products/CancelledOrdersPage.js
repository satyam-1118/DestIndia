
import React, { useState, useEffect, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import Sidebar from '../Common/Sidebar';
import './CancelledOrdersPage.css';
import axios from 'axios'; // Make sure axios is installed

const CancelledOrdersPage = () => {
  const { orderId } = useParams();
  const [orderData, setOrderData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const printSectionRef = useRef(null);

  useEffect(() => {
    // Fetch order data from the real API
    const fetchOrderData = async () => {
      setLoading(true);
      setError(null);
      
      // Check if orderId is valid before making the API call
      if (!orderId) {
        setError('No order ID provided. Please select a valid order.');
        setLoading(false);
        return;
      }
      
      try {
        // Make API call to fetch cancelled order details
        const response = await axios.get(`https://e-commerce-node-js-apis.onrender.com/vendor/order/cancelled/${orderId}`);
        
        // Check if response contains the order data
        if (response.data && response.data.data) {
          setOrderData(response.data.data);
        } else {
          throw new Error('Order data not found in the response');
        }
      } catch (err) {
        console.error('Error fetching order data:', err);
        setError(
          err.response?.status === 404 
            ? `Order #${orderId} not found` 
            : err.message || 'Failed to fetch order data'
        );
      } finally {
        setLoading(false);
      }
    };

    fetchOrderData();
  }, [orderId]);
  
  // Handle print functionality
  const handlePrint = () => {
    // Store the current page title
    const originalTitle = document.title;
    
    // Set a new title for the print
    document.title = `Cancelled Order-${orderData?.orderNumber}`;
    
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

  // Handle API error state
  if (error) {
    return (
      <div className="page-container">
        <div className="sidebar-wrapper">
          <Sidebar />
        </div>
        
        <div className="main-content">
          <div className="order-details-container error">
            <div className="error-icon">⚠️</div>
            <h3>Error Loading Order</h3>
            <p>{error}</p>
            <Link to="/orders/cancelled" className="btn-back">
              Back to Cancelled Orders
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // Handle loading state
  if (loading) {
    return (
      <div className="page-container">
        <div className="sidebar-wrapper">
          <Sidebar />
        </div>
        
        <div className="main-content">
          <div className="order-details-container loading">
            <div className="loading-spinner"></div>
            <p>Loading order details...</p>
          </div>
        </div>
      </div>
    );
  }

  // Format dates - helper function
  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString('en-IN');
  };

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
                <h2>Cancelled Order #{orderData.orderNumber}</h2>
                <div className="order-date">
                  <span>Placed on: {formatDate(orderData.date)}</span>
                  <span> | Cancelled on: {formatDate(orderData.cancellationDate)}</span>
                </div>
              </div>
              <div className="order-header-right">
                <div className={`order-status status-${orderData.status?.toLowerCase()}`}>
                  {orderData.status || 'Cancelled'}
                </div>
                <div className={`payment-status status-${orderData.paymentStatus?.toLowerCase()}`}>
                  {orderData.paymentStatus || 'N/A'}
                </div>
                <Link to="/orders/cancelled" className="btn-back no-print">
                  Back to Cancelled Orders
                </Link>
              </div>
            </div>

            <div className="cancellation-banner">
              <div className="cancel-icon">✕</div>
              <div className="banner-text">
                <h3>Order Cancelled</h3>
                <p>This order was cancelled on {formatDate(orderData.cancellationDate)}</p>
              </div>
            </div>

            <div className="cancellation-details">
              <h3>Cancellation Information</h3>
              <div className="cancellation-info-grid">
                <div className="info-item">
                  <span className="info-label">Reason:</span>
                  <span className="info-value">{orderData.cancellationReason || 'Not specified'}</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Initiated By:</span>
                  <span className="info-value">{orderData.cancellationInitiatedBy || 'Not specified'}</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Approved By:</span>
                  <span className="info-value">{orderData.cancellationApprovedBy || 'Not specified'}</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Refund Status:</span>
                  <span className="info-value">{orderData.paymentStatus || 'Not specified'}</span>
                </div>
              </div>
              <div className="cancellation-notes">
                <span className="notes-label">Additional Notes:</span>
                <p>{orderData.cancellationNotes || 'No additional notes available.'}</p>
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
                  {orderData.shippingAddress?.street}<br />
                  {orderData.shippingAddress?.city}, {orderData.shippingAddress?.state} {orderData.shippingAddress?.zipCode}<br />
                  {orderData.shippingAddress?.country}
                </address>
              </div>

              <div className="order-card payment-info">
                <h3>Payment Information</h3>
                <p><strong>Method:</strong> {orderData.paymentMethod || 'Not specified'}</p>
                <p><strong>Original Amount:</strong> ₹{(orderData.total || 0).toLocaleString('en-IN')}</p>
                <p className="refund-info"><strong>Refund Amount:</strong> ₹{(orderData.refundAmount || 0).toLocaleString('en-IN')}</p>
                <p><strong>Refund Date:</strong> {formatDate(orderData.refundDate)}</p>
                <p><strong>Refund Transaction ID:</strong> {orderData.refundTransactionId || 'Not available'}</p>
              </div>

              <div className="order-card refund-timeline">
                <h3>Refund Timeline</h3>
                <ul className="timeline">
                  <li className="timeline-item completed">
                    <div className="timeline-marker"></div>
                    <div className="timeline-content">
                      <h4>Cancellation Requested</h4>
                      <p>{formatDate(orderData.cancellationDate)}</p>
                    </div>
                  </li>
                  <li className="timeline-item completed">
                    <div className="timeline-marker"></div>
                    <div className="timeline-content">
                      <h4>Cancellation Approved</h4>
                      <p>{formatDate(orderData.cancellationDate)}</p>
                    </div>
                  </li>
                  <li className="timeline-item completed">
                    <div className="timeline-marker"></div>
                    <div className="timeline-content">
                      <h4>Refund Initiated</h4>
                      <p>{formatDate(orderData.refundDate)}</p>
                    </div>
                  </li>
                  <li className="timeline-item completed">
                    <div className="timeline-marker"></div>
                    <div className="timeline-content">
                      <h4>Refund Completed</h4>
                      <p>{formatDate(orderData.refundDate)}</p>
                    </div>
                  </li>
                </ul>
              </div>
            </div>

            <div className="order-card order-items">
              <h3>Cancelled Items</h3>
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
                  {orderData.items && orderData.items.map(item => (
                    <tr key={item.id}>
                      <td className="product-cell">
                        <div className="product-info">
                          <div className="product-image">
                            <img src={item.image ? `/images/${item.image}` : '/images/placeholder.jpg'} alt={item.productName} />
                          </div>
                          <div className="product-name">{item.productName}</div>
                        </div>
                      </td>
                      <td>{item.sku || 'N/A'}</td>
                      <td>₹{(item.price || 0).toLocaleString('en-IN')}</td>
                      <td>{item.quantity || 0}</td>
                      <td>₹{(item.total || 0).toLocaleString('en-IN')}</td>
                    </tr>
                  ))}
                  {(!orderData.items || orderData.items.length === 0) && (
                    <tr>
                      <td colSpan="5" className="no-items">No items found for this order</td>
                    </tr>
                  )}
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
                {(orderData.discount || 0) > 0 && (
                  <div className="summary-row discount">
                    <span>Discount:</span>
                    <span>-₹{(orderData.discount || 0).toLocaleString('en-IN')}</span>
                  </div>
                )}
                <div className="summary-row total">
                  <span>Total:</span>
                  <span>₹{(orderData.total || 0).toLocaleString('en-IN')}</span>
                </div>
                <div className="summary-row refund">
                  <span>Refunded:</span>
                  <span>₹{(orderData.refundAmount || 0).toLocaleString('en-IN')}</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="order-actions no-print">
            <button className="btn-print-order" onClick={handlePrint}>Print Order</button>
            <button className="btn-contact-customer">Contact Customer</button>
            <button className="btn-view-refund">View Refund Details</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CancelledOrdersPage;
