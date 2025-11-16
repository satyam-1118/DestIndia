import React, { useState, useEffect } from 'react';
import { ShoppingCart, Truck, ChevronDown, CheckCircle, Info, Minus, Plus, Save, Trash2, Shield, Clock } from 'lucide-react';
import "./Cart.css"
const Cart = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [pincode, setPincode] = useState('');
  const [showPincodeInput, setShowPincodeInput] = useState(false);
  const [apiCallsEnabled, setApiCallsEnabled] = useState(false);
  const [addressModalOpen, setAddressModalOpen] = useState(false);
  const [address, setAddress] = useState({
    fullName: '',
    mobileNumber: '',
    pincode: '',
    locality: '',
    addressLine: '',
    cityDistrictTown: '',
    state: '',
    landmark: '',
    addressType: 'Home'
  });
  const [addressErrors, setAddressErrors] = useState({});
  
  // API base URL
  const API_URL = "https://e-commerce-node-js-apis.onrender.com";

  const [protection, setProtection] = useState({
    name: 'Complete Mobile Protection Powered By OneAssist',
    period: '1 Year',
    originalPrice: 1799,
    price: 1399,
    discount: '22% off',
    isAdded: false
  });

  // Initial sample data if local storage is empty
  const sampleCartItems = [
    {
      id: 1,
      name: 'OnePlus Nord CE4 (Dark Chrome, 256 GB)',
      specs: '8 GB RAM',
      seller: 'ExclusiveOffer',
      isAssured: true,
      originalPrice: 26999,
      price: 23711,
      discount: '12% Off',
      offersAvailable: 8,
      delivery: 'Wed Mar 5',
      freeDelivery: true,
      quantity: 1,
      image: '/api/placeholder/240/300',
      actualImage: true,
      securedPackaging: 59
    },
    {
      id: 2,
      name: 'stylo queen Women Solid Casual White Shirt',
      specs: 'Size: M',
      seller: 'StyloQueen',
      isAssured: false,
      originalPrice: 1650,
      price: 395,
      discount: '76% Off',
      couponsApplied: 1,
      delivery: 'Wed Mar 5',
      freeDelivery: true,
      quantity: 1,
      image: '/api/placeholder/120/150',
      coinReward: 18,
      payPrice: 377
    },
    {
      id: 3,
      name: 'METRONAUT Flared Women Black Jeans',
      specs: 'Size: 30',
      seller: 'VINODKMR',
      isAssured: false,
      originalPrice: 1999,
      price: 908,
      discount: '54% Off',
      offersAvailable: 4,
      delivery: 'Tue Mar 4',
      freeDelivery: true,
      quantity: 1,
      image: '/api/placeholder/120/150'
    }
  ];

  // Load cart and protection from local storage when component mounts
  useEffect(() => {
    setLoading(true);
    try {
      // Load cart
      const savedCart = localStorage.getItem('cartItems');
      if (savedCart && savedCart !== 'undefined') {
        setItems(JSON.parse(savedCart));
      } else {
        // If no cart exists in localStorage, initialize with sample data
        setItems(sampleCartItems);
        localStorage.setItem('cartItems', JSON.stringify(sampleCartItems));
      }
      
      // Load protection status
      const savedProtection = localStorage.getItem('protection');
      if (savedProtection && savedProtection !== 'undefined') {
        setProtection(JSON.parse(savedProtection));
      }
      
      // Load saved address if exists
      const savedAddress = localStorage.getItem('userAddress');
      if (savedAddress && savedAddress !== 'undefined') {
        setAddress(JSON.parse(savedAddress));
      }
      
      // Check if API is available
      checkApiAvailability();
    } catch (error) {
      console.error('Error loading data from localStorage:', error);
      setError('Failed to load your cart. Initializing with sample data.');
      setItems(sampleCartItems);
    } finally {
      setLoading(false);
    }
  }, []);
  
  // Check API availability
  const checkApiAvailability = async () => {
    try {
      const response = await fetch(`${API_URL}/api/health`, { 
        method: 'GET',
        headers: { 'Content-Type': 'application/json' }
      });
      
      if (response.ok) {
        setApiCallsEnabled(true);
      }
    } catch (error) {
      console.log('API not available, using local storage only');
      setApiCallsEnabled(false);
    }
  };
  
  // Update localStorage whenever cart items change
  useEffect(() => {
    if (!loading) {
      localStorage.setItem('cartItems', JSON.stringify(items));
    }
  }, [items, loading]);

  const handleQuantityChange = (id, change) => {
    // Update the items state
    const updatedItems = items.map(item => 
      item.id === id 
      ? { ...item, quantity: Math.max(1, item.quantity + change) } 
      : item
    );
    
    // Update state and localStorage
    setItems(updatedItems);
    localStorage.setItem('cartItems', JSON.stringify(updatedItems));
  };

  const handleRemoveItem = (id) => {
    // Filter out the item with the specified id
    const updatedItems = items.filter(item => item.id !== id);
    
    // Update state and localStorage
    setItems(updatedItems);
    localStorage.setItem('cartItems', JSON.stringify(updatedItems));
  };

  const handleAddProtection = () => {
    // Update protection state
    const updatedProtection = { ...protection, isAdded: true };
    setProtection(updatedProtection);
    
    // Save protection state to localStorage
    localStorage.setItem('protection', JSON.stringify(updatedProtection));
  };

  const handleAddToWishlist = (productId) => {
    try {
      // Get current wishlist from localStorage
      const wishlistJSON = localStorage.getItem('wishlist');
      let wishlist = wishlistJSON ? JSON.parse(wishlistJSON) : [];
      
      // Add item to wishlist if not already there
      if (!wishlist.includes(productId)) {
        wishlist.push(productId);
        localStorage.setItem('wishlist', JSON.stringify(wishlist));
      }
      
      // Remove from cart
      handleRemoveItem(productId);
      
      alert('Item added to wishlist successfully!');
    } catch (error) {
      console.error('Error adding to wishlist:', error);
      alert('Failed to add item to wishlist. Please try again.');
    }
  };

  const handlePincodeChange = (e) => {
    // Only allow numbers
    const value = e.target.value.replace(/\D/g, '');
    if (value.length <= 6) {
      setPincode(value);
    }
  };

  const checkDeliveryAvailability = () => {
    if (pincode.length === 6) {
      // In a real implementation with working API, you would check delivery availability
      alert(`Delivery available to pincode ${pincode}`);
      setShowPincodeInput(false);
    } else {
      alert('Please enter a valid 6-digit pincode');
    }
  };

  const handlePlaceOrder = () => {
    if (items.length === 0) {
      alert("Your cart is empty!");
      return;
    }
    
    // Open address modal to proceed with order
    setAddressModalOpen(true);
  };
  
  const handleAddressChange = (e) => {
    const { name, value } = e.target;
    setAddress(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (addressErrors[name]) {
      setAddressErrors(prev => ({
        ...prev,
        [name]: null
      }));
    }
  };
  
  const validateAddress = () => {
    const errors = {};
    
    if (!address.fullName.trim()) errors.fullName = "Name is required";
    if (!address.mobileNumber.trim()) errors.mobileNumber = "Mobile number is required";
    else if (!/^\d{10}$/.test(address.mobileNumber)) errors.mobileNumber = "Enter valid 10-digit number";
    
    if (!address.pincode.trim()) errors.pincode = "Pincode is required";
    else if (!/^\d{6}$/.test(address.pincode)) errors.pincode = "Enter valid 6-digit pincode";
    
    if (!address.locality.trim()) errors.locality = "Locality is required";
    if (!address.addressLine.trim()) errors.addressLine = "Address is required";
    if (!address.cityDistrictTown.trim()) errors.cityDistrictTown = "City is required";
    if (!address.state.trim()) errors.state = "State is required";
    
    setAddressErrors(errors);
    return Object.keys(errors).length === 0;
  };
  
  const completeOrder = async () => {
    if (!validateAddress()) {
      return;
    }
    
    // Save address for future use
    localStorage.setItem('userAddress', JSON.stringify(address));
    
    try {
      // Create an order object for submission
      const orderItems = items.map(item => ({
        productId: item.id,
        name: item.name,
        price: item.price,
        quantity: item.quantity,
        image: item.image
      }));
      
      const orderData = {
        items: orderItems,
        shippingAddress: address,
        totalAmount: calculatePriceDetails().totalAmount,
        paymentMethod: "COD",
        status: "PLACED"
      };
      
      if (protection.isAdded) {
        orderData.items.push({
          productId: "protection-1",
          name: protection.name,
          price: protection.price,
          quantity: 1,
          image: "/api/placeholder/120/150"
        });
      }
      
      if (apiCallsEnabled) {
        // Try to create order via API
        const token = localStorage.getItem('token');
        
        const response = await fetch(`${API_URL}/api/orders`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': token ? `Bearer ${token}` : ''
          },
          body: JSON.stringify(orderData)
        });
        
        if (!response.ok) {
          throw new Error(`Failed to create order: ${response.status}`);
        }
        
        const result = await response.json();
        
        // Save order to local storage as well
        saveOrderToLocalStorage({
          ...orderData,
          orderId: result.orderId || 'ORD-' + Date.now(),
          orderDate: new Date().toISOString()
        });
        
        alert(`Order placed successfully! Order ID: ${result.orderId || 'ORD-' + Date.now()}`);
      } else {
        // Offline mode - just save to localStorage
        const orderId = 'ORD-' + Date.now();
        
        saveOrderToLocalStorage({
          ...orderData,
          orderId: orderId,
          orderDate: new Date().toISOString()
        });
        
        alert(`Order placed successfully! Order ID: ${orderId}`);
      }
      
      // Clear cart
      localStorage.removeItem('cartItems');
      setItems([]);
      
      // Reset protection
      setProtection({ ...protection, isAdded: false });
      localStorage.removeItem('protection');
      
      // Close modal
      setAddressModalOpen(false);
    } catch (error) {
      console.error('Error placing order:', error);
      alert('Failed to place order. Please try again.');
    }
  };
  
  const saveOrderToLocalStorage = (order) => {
    // Get existing orders or initialize
    const ordersJSON = localStorage.getItem('orders');
    const orders = ordersJSON ? JSON.parse(ordersJSON) : [];
    
    // Add new order to orders array
    orders.push(order);
    
    // Save to localStorage
    localStorage.setItem('orders', JSON.stringify(orders));
  };

  // Calculate all price details
  const calculatePriceDetails = () => {
    const itemsTotal = items.reduce((total, item) => total + item.originalPrice * item.quantity, 0);
    const itemsDiscountedTotal = items.reduce((total, item) => total + item.price * item.quantity, 0);
    const discount = itemsTotal - itemsDiscountedTotal;
    const protectionCost = protection.isAdded ? protection.price : 0;
    const buyMoreSaveMore = 30; // As shown in the image
    const couponsDiscount = 215; // As shown in the image
    const deliveryCharge = 0; // Free delivery
    const securedPackagingFee = items.reduce((total, item) => total + (item.securedPackaging || 0), 0);

    const totalAmount = itemsDiscountedTotal + protectionCost + securedPackagingFee - buyMoreSaveMore - couponsDiscount;
    const totalSaving = discount + buyMoreSaveMore + couponsDiscount;

    return {
      itemsTotal,
      discount,
      buyMoreSaveMore,
      couponsDiscount,
      deliveryCharge,
      securedPackagingFee,
      totalAmount,
      totalSaving
    };
  };

  const priceDetails = calculatePriceDetails();

  if (loading) {
    return (
      <div className="cart-container loading">
        <div className="loading-message">Loading your cart...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="cart-container error">
        <div className="error-message">{error}</div>
        <button className="primary-button" onClick={() => window.location.reload()}>Try Again</button>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="cart-container empty">
        <div className="empty-cart">
          <ShoppingCart size={64} className="empty-cart-icon" />
          <h2>Your cart is empty</h2>
          <p>Looks like you haven't added anything to your cart yet.</p>
          <a href="/products" className="primary-button">Continue Shopping</a>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-container">
      <div className="cart-left">
        <div className="address-bar">
          <span className="address-title"><Truck size={18} /> From Saved Addresses</span>
          {showPincodeInput ? (
            <div className="pincode-input-container">
              <input 
                type="text" 
                value={pincode} 
                onChange={handlePincodeChange} 
                placeholder="Enter 6 digit pincode" 
                className="pincode-input"
                maxLength={6}
              />
              <button className="primary-button" onClick={checkDeliveryAvailability}>Check</button>
              <button className="secondary-button" onClick={() => setShowPincodeInput(false)}>Cancel</button>
            </div>
          ) : (
            <button className="primary-button" onClick={() => setShowPincodeInput(true)}>
              Enter Delivery Pincode <ChevronDown size={16} />
            </button>
          )}
        </div>

        {items.map((item) => (
          <div className="cart-item" key={item.id}>
            <div className="item-image">
              {item.id === 1 ? (
                <div className="actual-product-image">
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    className="oneplus-image" 
                  />
                  {/* Heart Icon */}
                  <button 
                    className="wishlist-button"
                    onClick={() => handleAddToWishlist(item.id)}
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                    </svg>
                  </button>
                </div>
              ) : (
                <img src={item.image} alt={item.name} />
              )}
            </div>
            <div className="item-details">
              <h3>{item.name}</h3>
              <p>{item.specs}</p>
              <p className="seller-info">
                Seller: {item.seller}
                {item.isAssured && <span className="assured-badge"><CheckCircle size={12} /> Assured</span>}
              </p>
              <div className="price-section">
                <span className="current-price">₹{item.price.toLocaleString()}</span>
                <span className="original-price">₹{item.originalPrice.toLocaleString()}</span>
                <span className="discount">{item.discount}</span>
                {item.offersAvailable > 0 && 
                  <span className="offers-available">{item.offersAvailable} offers available <Info size={14} className="info-icon" /></span>
                }
                {item.couponsApplied > 0 && 
                  <span className="coupon-applied">{item.couponsApplied} coupon applied <Info size={14} className="info-icon" /></span>
                }
              </div>
              {item.payPrice > 0 && 
                <div className="pay-price">
                  Or Pay ₹{item.payPrice} <span className="coin-reward">+ {item.coinReward}</span>
                </div>
              }
              <div className="delivery-info">
                <Clock size={16} className="delivery-icon" /> Delivery by {item.delivery} {item.freeDelivery && <span className="free-text">| Free</span>}
              </div>
              {item.securedPackaging > 0 && 
                <div className="packaging-fee">
                  + ₹{item.securedPackaging} Secured Packaging Fee
                </div>
              }
            </div>
            <div className="item-actions">
              <div className="quantity-controls">
                <button 
                  onClick={() => handleQuantityChange(item.id, -1)}
                  className="quantity-btn"
                  disabled={item.quantity <= 1}
                >
                  <Minus size={14} />
                </button>
                <input type="text" value={item.quantity} readOnly />
                <button 
                  onClick={() => handleQuantityChange(item.id, 1)}
                  className="quantity-btn"
                >
                  <Plus size={14} />
                </button>
              </div>
              <div className="item-buttons">
                <button 
                  className="secondary-button"
                  onClick={() => handleAddToWishlist(item.id)}
                >
                  <Save size={14} className="button-icon" /> SAVE FOR LATER
                </button>
                <button 
                  className="secondary-button" 
                  onClick={() => handleRemoveItem(item.id)}
                >
                  <Trash2 size={14} className="button-icon" /> REMOVE
                </button>
              </div>
            </div>
          </div>
        ))}

        {/* Protection Plan Section */}
        <div className="protection-plan">
          <div className="protection-icon">
            <Shield size={48} className="shield-icon" />
          </div>
          <div className="protection-details">
            <h3><Shield size={16} className="title-icon" /> OneAssist Complete Mobile Protection</h3>
            <p>{protection.name}</p>
            <p>{protection.period}</p>
            <div className="price-section">
              <span className="current-price">₹{protection.price.toLocaleString()}</span>
              <span className="original-price">₹{protection.originalPrice.toLocaleString()}</span>
              <span className="discount">{protection.discount}</span>
            </div>
            <p className="protection-info">
              Get brand authorised repairs for all phone damages with free pickup and 
              drop. If we can't repair it, we will replace it! <span className="know-more">Know More</span>
            </p>
          </div>
          <div className="protection-action">
            <button 
              className="primary-button"
              onClick={handleAddProtection}
              disabled={protection.isAdded}
            >
              {protection.isAdded ? 'Added' : 'Add Item'}
            </button>
          </div>
        </div>

        <div className="place-order-bottom">
          <button className="place-order-button" onClick={handlePlaceOrder}>
            PLACE ORDER
          </button>
        </div>
      </div>

      <div className="cart-right">
        <div className="price-details">
          <h2><ShoppingCart size={16} className="price-icon" /> PRICE DETAILS</h2>
          
          <div className="price-row">
            <span>Price ({items.length} items)</span>
            <span>₹{priceDetails.itemsTotal.toLocaleString()}</span>
          </div>
          
          <div className="price-row discount-row">
            <span>Discount</span>
            <span className="discount-value">− ₹{priceDetails.discount.toLocaleString()}</span>
          </div>
          
          <div className="price-row">
            <span>Buy more & save more</span>
            <span className="discount-value">− ₹{priceDetails.buyMoreSaveMore}</span>
          </div>
          
          <div className="price-row">
            <span>Coupons for you</span>
            <span className="discount-value">− ₹{priceDetails.couponsDiscount}</span>
          </div>
          
          <div className="price-row">
            <span>Delivery Charges</span>
            <span>
              <span className="strikethrough">₹160</span> 
              <span className="free-text">Free</span>
            </span>
          </div>
          
          <div className="price-row">
            <span>Secured Packaging Fee</span>
            <span>₹{priceDetails.securedPackagingFee}</span>
          </div>
          
          <div className="price-row total-row">
            <span>Total Amount</span>
            <span>₹{priceDetails.totalAmount.toLocaleString()}</span>
          </div>
          
          <div className="total-savings">
            You will save ₹{priceDetails.totalSaving.toLocaleString()} on this order
          </div>
        </div>

        <div className="safe-secure">
          <CheckCircle size={20} className="checkmark-icon" />
          <span>Safe and Secure Payments. Easy returns. 100% Authentic products.</span>
        </div>
      </div>

      {/* Address Modal */}
      {addressModalOpen && (
        <div className="address-modal-overlay">
          <div className="address-modal">
            <div className="address-modal-header">
              <h2>Delivery Address</h2>
              <button 
                className="close-button"
                onClick={() => setAddressModalOpen(false)}
              >
                &times;
              </button>
            </div>
            
            <div className="address-form">
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="fullName">Full Name *</label>
                  <input
                    type="text"
                    id="fullName"
                    name="fullName"
                    value={address.fullName}
                    onChange={handleAddressChange}
                    className={addressErrors.fullName ? "input-error" : ""}
                  />
                  {addressErrors.fullName && <div className="error-text">{addressErrors.fullName}</div>}
                </div>
                
                <div className="form-group">
                  <label htmlFor="mobileNumber">Mobile Number *</label>
                  <input
                    type="tel"
                    id="mobileNumber"
                    name="mobileNumber"
                    value={address.mobileNumber}
                    onChange={handleAddressChange}
                    className={addressErrors.mobileNumber ? "input-error" : ""}
                    maxLength={10}
                  />
                  {addressErrors.mobileNumber && <div className="error-text">{addressErrors.mobileNumber}</div>}
                </div>
              </div>
              
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="pincode">Pincode *</label>
                  <input
                    type="text"
                    id="pincode"
                    name="pincode"
                    value={address.pincode}
                    onChange={handleAddressChange}
                    className={addressErrors.pincode ? "input-error" : ""}
                    maxLength={6}
                  />
                  {addressErrors.pincode && <div className="error-text">{addressErrors.pincode}</div>}
                </div>
                
                <div className="form-group">
                  <label htmlFor="locality">Locality *</label>
                  <input
                    type="text"
                    id="locality"
                    name="locality"
                    value={address.locality}
                    onChange={handleAddressChange}
                    className={addressErrors.locality ? "input-error" : ""}
                  />
                  {addressErrors.locality && <div className="error-text">{addressErrors.locality}</div>}
                </div>
              </div>
              
              <div className="form-group">
                <label htmlFor="addressLine">Address (Area and Street) *</label>
                <textarea
                  id="addressLine"
                  name="addressLine"
                  value={address.addressLine}
                  onChange={handleAddressChange}
                  className={addressErrors.addressLine ? "input-error" : ""}
                  rows={4}
                />
                {addressErrors.addressLine && <div className="error-text">{addressErrors.addressLine}</div>}
              </div>
              
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="cityDistrictTown">City/District/Town *</label>
                  <input
                    type="text"
                    id="cityDistrictTown"
                    name="cityDistrictTown"
                    value={address.cityDistrictTown}
                    onChange={handleAddressChange}
                    className={addressErrors.cityDistrictTown ? "input-error" : ""}
                  />
                  {addressErrors.cityDistrictTown && <div className="error-text">{addressErrors.cityDistrictTown}</div>}
                </div>
                
                <div className="form-group">
                  <label htmlFor="state">State *</label>
                  <select
                    id="state"
                    name="state"
                    value={address.state}
                    onChange={handleAddressChange}
                    className={addressErrors.state ? "input-error" : ""}
                  >
                    <option value="">Select State</option>
                    <option value="Andhra Pradesh">Andhra Pradesh</option>
                    <option value="Delhi">Delhi</option>
                    <option value="Gujarat">Gujarat</option>
                    <option value="Karnataka">Karnataka</option>
                    <option value="Kerala">Kerala</option>
                    <option value="Maharashtra">Maharashtra</option>
                    <option value="Tamil Nadu">Tamil Nadu</option>
                    <option value="Uttar Pradesh">Uttar Pradesh</option>
                    <option value="West Bengal">West Bengal</option>
                    {/* Add more states as needed */}
                  </select>
                  {addressErrors.state && <div className="error-text">{addressErrors.state}</div>}
                </div>
              </div>
              
              <div className="form-group">
                <label htmlFor="landmark">Landmark (Optional)</label>
                <input
                  type="text"
                  id="landmark"
                  name="landmark"
                  value={address.landmark}
                  onChange={handleAddressChange}
                />
              </div>
              
              <div className="form-group">
                <label>Address Type</label>
                <div className="address-type-buttons">
                  <button
                    type="button"
                    className={address.addressType === 'Home' ? 'address-type-active' : ''}
                    onClick={() => setAddress({...address, addressType: 'Home'})}
                  >
                    Home
                  </button>
                  <button
                    type="button"
                    className={address.addressType === 'Work' ? 'address-type-active' : ''}
                    onClick={() => setAddress({...address, addressType: 'Work'})}
                  >
                    Work
                  </button>
                </div>
              </div>
              
              <div className="form-actions">
                <button 
                  className="secondary-button"
                  onClick={() => setAddressModalOpen(false)}
                >
                  Cancel
                </button>
                <button 
                  className="primary-button"
                  onClick={completeOrder}
                >
                  Deliver to this Address
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;