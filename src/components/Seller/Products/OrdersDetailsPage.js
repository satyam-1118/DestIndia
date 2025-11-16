import React, { useState, useEffect, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import Sidebar from '../Common/Sidebar';
import './OrderDetailsPage.css';
import { useReactToPrint } from 'react-to-print';

const OrderDetailsPage = () => {
  const { orderId } = useParams();
  const [orderData, setOrderData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isStatusModalOpen, setIsStatusModalOpen] = useState(false);
  const [newStatus, setNewStatus] = useState('');
  const [error, setError] = useState(null);
  const printSectionRef = useRef(null);

  useEffect(() => {
    // Fetch order data from the actual API
    const fetchOrderData = async () => {
      setLoading(true);
      setError(null);
      
      try {
        const response = await fetch(`https://e-commerce-node-js-apis.onrender.com/vendor/order/show/${orderId}`);
        
        if (!response.ok) {
          throw new Error(`API request failed with status ${response.status}`);
        }
        
        const data = await response.json();
        
        // Check if the API returned success status
        if (data.status === 'success') {
          // Format the data to match your component's expected structure
          const formattedOrder = formatOrderData(data.data);
          setOrderData(formattedOrder);
        } else {
          throw new Error(data.message || 'Failed to fetch order data');
        }
      } catch (err) {
        console.error('Error fetching order data:', err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchOrderData();
  }, [orderId]);
  
  // Helper function to format API data to match component expectations
  const formatOrderData = (apiData) => {
    // Make sure to adjust this function based on the actual API response structure
    // This is a placeholder based on assumptions of the API structure
    return {
      id: apiData._id,
      orderNumber: apiData.order_number || `ORD-${apiData._id.slice(-6)}`,
      date: apiData.createdAt || apiData.created_at,
      status: apiData.status || "Pending",
      paymentStatus: apiData.payment_status || "Pending",
      paymentMethod: apiData.payment_method || "Not specified",
      customerName: apiData.customer?.name || apiData.shipping_address?.name || "N/A",
      customerEmail: apiData.customer?.email || "N/A",
      customerPhone: apiData.customer?.phone || apiData.shipping_address?.phone || "N/A",
      shippingAddress: {
        street: apiData.shipping_address?.address || "N/A",
        city: apiData.shipping_address?.city || "N/A",
        state: apiData.shipping_address?.state || "N/A",
        zipCode: apiData.shipping_address?.zip || "N/A",
        country: apiData.shipping_address?.country || "India"
      },
      billingAddress: {
        street: apiData.billing_address?.address || apiData.shipping_address?.address || "N/A",
        city: apiData.billing_address?.city || apiData.shipping_address?.city || "N/A",
        state: apiData.billing_address?.state || apiData.shipping_address?.state || "N/A",
        zipCode: apiData.billing_address?.zip || apiData.shipping_address?.zip || "N/A",
        country: apiData.billing_address?.country || apiData.shipping_address?.country || "India"
      },
      items: Array.isArray(apiData.items) ? apiData.items.map(item => ({
        id: item._id || item.product_id,
        productName: item.product_name || item.name || "Product",
        sku: item.sku || "SKU",
        price: item.price || 0,
        quantity: item.quantity || 1,
        total: (item.price * item.quantity) || item.total || 0,
        image: item.image || "default-product.jpg"
      })) : [],
      subtotal: apiData.subtotal || 0,
      tax: apiData.tax || 0,
      shipping: apiData.shipping_cost || 0,
      discount: apiData.discount || 0,
      total: apiData.total || 0,
      notes: apiData.notes || "",
      trackingNumber: apiData.tracking_number || "Not available",
      courierCompany: apiData.courier_company || "Not specified"
    };
  };
  
  // Handle order status update - you might need to modify this to call the update API
  const handleUpdateStatus = () => {
    setIsStatusModalOpen(true);
    setNewStatus(orderData.status);
  };
  
  const handleStatusChange = (e) => {
    setNewStatus(e.target.value);
  };
  
  const submitStatusUpdate = async () => {
    try {
      // Call the API to update the order status
      // This is a placeholder - replace with actual API endpoint
      const response = await fetch(`https://e-commerce-node-js-apis.onrender.com/vendor/order/update-status/${orderId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          // Add any authentication headers if needed
        },
        body: JSON.stringify({ status: newStatus })
      });
      
      if (!response.ok) {
        throw new Error(`Failed to update status: ${response.statusText}`);
      }
      
      const data = await response.json();
      
      if (data.status === 'success') {
        // Update local state
        setOrderData({
          ...orderData,
          status: newStatus
        });
        alert(`Order status updated to: ${newStatus}`);
      } else {
        throw new Error(data.message || 'Failed to update status');
      }
    } catch (err) {
      console.error('Error updating order status:', err);
      alert(`Failed to update status: ${err.message}`);
    } finally {
      setIsStatusModalOpen(false);
    }
  };
  
  const closeStatusModal = () => {
    setIsStatusModalOpen(false);
  };
  
  // Handle print functionality
  const handlePrint = useReactToPrint({
    content: () => printSectionRef.current,
    documentTitle: `Order-${orderData?.orderNumber}`,
    removeAfterPrint: true,
  });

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

  if (error) {
    return (
      <div className="page-container">
        <div className="sidebar-wrapper">
          <Sidebar />
        </div>
        
        <div className="main-content">
          <div className="order-details-container error">
            <h2>Error Loading Order</h2>
            <p>{error}</p>
            <Link to="/orders/all" className="btn-back">
              Back to Orders
            </Link>
          </div>
        </div>
      </div>
    );
  }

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
                <h2>Order #{orderData.orderNumber}</h2>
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
                <Link to="/orders/all" className="btn-back no-print">
                  Back to Orders
                </Link>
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
            </div>

            <div className="order-card payment-info">
              <h3>Payment Information</h3>
              <p><strong>Method:</strong> {orderData.paymentMethod}</p>
              <p><strong>Status:</strong> {orderData.paymentStatus}</p>
            </div>

            <div className="order-card delivery-info">
              <h3>Delivery Information</h3>
              <p><strong>Courier:</strong> {orderData.courierCompany}</p>
              <p><strong>Tracking:</strong> {orderData.trackingNumber}</p>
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
                  <tr key={item.id}>
                    <td className="product-cell">
                      <div className="product-info">
                        <div className="product-image">
                          <img 
                            src={item.image.startsWith('http') ? item.image : `/images/${item.image}`} 
                            alt={item.productName} 
                            onError={(e) => {e.target.src = '/images/default-product.jpg'}}
                          />
                        </div>
                        <div className="product-name">{item.productName}</div>
                      </div>
                    </td>
                    <td>{item.sku}</td>
                    <td>₹{item.price.toLocaleString('en-IN')}</td>
                    <td>{item.quantity}</td>
                    <td>₹{item.total.toLocaleString('en-IN')}</td>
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
                <span>₹{orderData.subtotal.toLocaleString('en-IN')}</span>
              </div>
              <div className="summary-row">
                <span>Shipping:</span>
                <span>₹{orderData.shipping.toLocaleString('en-IN')}</span>
              </div>
              <div className="summary-row">
                <span>Tax:</span>
                <span>₹{orderData.tax.toLocaleString('en-IN')}</span>
              </div>
              {orderData.discount > 0 && (
                <div className="summary-row discount">
                  <span>Discount:</span>
                  <span>-₹{orderData.discount.toLocaleString('en-IN')}</span>
                </div>
              )}
              <div className="summary-row total">
                <span>Total:</span>
                <span>₹{orderData.total.toLocaleString('en-IN')}</span>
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
                      <option value="Returned">Returned</option>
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
      </div>
    </div>
  );
};

export default OrderDetailsPage;