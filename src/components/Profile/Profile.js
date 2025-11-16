import React, { useState, useEffect } from 'react';
import './Profile.css';

const Profile = () => {
  // All state variables defined at the top level
  const [isEditing, setIsEditing] = useState(false);
  const [isAddressEditing, setIsAddressEditing] = useState(false);
  const [activeSection, setActiveSection] = useState('Profile');
  const [activeOrderTab, setActiveOrderTab] = useState('orders'); // 'orders' or 'returns'
  const [selectedOrder, setSelectedOrder] = useState(null);
  
  const [profileData, setProfileData] = useState({
    fullName: '',
    mobileNumber: '',
    emailId: '',
    gender: '',
    dateOfBirth: '',
    location: '',
    alternateMobile: '',
    hintName: ''
  });

  const [addressData, setAddressData] = useState({
    houseNo: '',
    buildingName: '',
    roadName: '',
    area: '',
    colony: '',
    city: '',
    state: '',
    pincode: '',
    addressType: ''
  });
  
  // Sample order data - in a real app, this would come from an API
  const [ordersData, setOrdersData] = useState([
    {
      id: 'ORD123456',
      date: '2025-02-15',
      status: 'Delivered',
      paymentMethod: 'Credit Card',
      totalAmount: 2499,
      items: [
        {
          id: 'PROD001',
          name: 'Premium Wireless Headphones',
          price: 1499,
          quantity: 1,
          image: 'headphones.jpg'
        },
        {
          id: 'PROD002',
          name: 'Smartphone Case',
          price: 499,
          quantity: 2,
          image: 'phone-case.jpg'
        }
      ],
      deliveryAddress: {
        name: 'John Doe',
        line1: '123 Main Street, Apartment 4B',
        line2: 'Silicon Valley',
        city: 'Bangalore',
        state: 'Karnataka',
        pincode: '560001',
        phone: '9876543210'
      }
    },
    {
      id: 'ORD789012',
      date: '2025-01-30',
      status: 'Processing',
      paymentMethod: 'UPI',
      totalAmount: 4999,
      items: [
        {
          id: 'PROD003',
          name: 'Smart Watch',
          price: 4999,
          quantity: 1,
          image: 'smartwatch.jpg'
        }
      ],
      deliveryAddress: {
        name: 'John Doe',
        line1: '123 Main Street, Apartment 4B',
        line2: 'Silicon Valley',
        city: 'Bangalore',
        state: 'Karnataka',
        pincode: '560001',
        phone: '9876543210'
      }
    }
  ]);
  
  // Sample returns data
  const [returnsData, setReturnsData] = useState([
    {
      id: 'RET456789',
      orderId: 'ORD123456',
      date: '2025-02-20',
      status: 'Return Approved',
      refundAmount: 499,
      reason: 'Wrong size',
      items: [
        {
          id: 'PROD002',
          name: 'Smartphone Case',
          price: 499,
          quantity: 1,
          image: 'phone-case.jpg'
        }
      ]
    }
  ]);

  const [editedData, setEditedData] = useState({ ...profileData });
  const [editedAddress, setEditedAddress] = useState({ ...addressData });
  const [errors, setErrors] = useState({});
  const [addressErrors, setAddressErrors] = useState({});
  const [isDataComplete, setIsDataComplete] = useState(false);
  const [isAddressComplete, setIsAddressComplete] = useState(false);

  // Validation functions
  const validateFullName = (name) => {
    return name.trim().length >= 2 && /^[A-Za-z\s]+$/.test(name);
  };

  const validateMobileNumber = (number) => {
    return /^[6-9]\d{9}$/.test(number);
  };

  const validateEmail = (email) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const validateDateOfBirth = (dob) => {
    // Basic date validation and ensure user is at least 16 years old
    const dobDate = new Date(dob);
    const today = new Date();
    const age = today.getFullYear() - dobDate.getFullYear();
    const monthDiff = today.getMonth() - dobDate.getMonth();
    
    return dob && 
           !isNaN(dobDate.getTime()) && 
           (age > 16 || (age === 16 && monthDiff >= 0));
  };

  const validatePincode = (pincode) => {
    return /^\d{6}$/.test(pincode);
  };

  // Validate all profile fields
  const validateForm = () => {
    const newErrors = {};

    if (!validateFullName(editedData.fullName)) {
      newErrors.fullName = 'Please enter a valid full name (at least 2 characters, letters only)';
    }

    if (!validateMobileNumber(editedData.mobileNumber)) {
      newErrors.mobileNumber = 'Please enter a valid 10-digit mobile number starting with 6-9';
    }

    if (!validateEmail(editedData.emailId)) {
      newErrors.emailId = 'Please enter a valid email address';
    }

    if (!editedData.gender) {
      newErrors.gender = 'Please select a gender';
    }

    if (!validateDateOfBirth(editedData.dateOfBirth)) {
      newErrors.dateOfBirth = 'Please enter a valid date of birth (must be at least 16 years old)';
    }

    if (!editedData.location.trim()) {
      newErrors.location = 'Please enter a location';
    }

    if (editedData.alternateMobile && !validateMobileNumber(editedData.alternateMobile)) {
      newErrors.alternateMobile = 'Please enter a valid alternate mobile number';
    }

    if (!editedData.hintName.trim()) {
      newErrors.hintName = 'Please enter a hint name';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Validate all address fields
  const validateAddressForm = () => {
    const newErrors = {};

    if (!editedAddress.houseNo.trim()) {
      newErrors.houseNo = 'Please enter a house number';
    }

    if (!editedAddress.roadName.trim()) {
      newErrors.roadName = 'Please enter a road name';
    }

    if (!editedAddress.area.trim()) {
      newErrors.area = 'Please enter an area';
    }

    if (!editedAddress.city.trim()) {
      newErrors.city = 'Please enter a city';
    }

    if (!editedAddress.state.trim()) {
      newErrors.state = 'Please select a state';
    }

    if (!validatePincode(editedAddress.pincode)) {
      newErrors.pincode = 'Please enter a valid 6-digit pincode';
    }

    if (!editedAddress.addressType) {
      newErrors.addressType = 'Please select an address type';
    }

    setAddressErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Check if all profile fields are filled
  useEffect(() => {
    const checkDataCompleteness = () => {
      return Object.values(editedData).every(value => 
        value !== null && value !== undefined && value.toString().trim() !== ''
      );
    };

    setIsDataComplete(checkDataCompleteness());
  }, [editedData]);

  // Check if all address fields are filled
  useEffect(() => {
    const checkAddressCompleteness = () => {
      return Object.values(editedAddress).every(value => 
        value !== null && value !== undefined && value.toString().trim() !== ''
      );
    };

    setIsAddressComplete(checkAddressCompleteness());
  }, [editedAddress]);

  const handleEditToggle = () => {
    if (isEditing) {
      // Attempt to save changes
      if (validateForm()) {
        setProfileData({ ...editedData });
        setIsEditing(false);
        setErrors({});
      }
    } else {
      // Start editing
      setEditedData({ ...profileData });
      setIsEditing(true);
    }
  };

  const handleAddressEditToggle = () => {
    if (isAddressEditing) {
      // Attempt to save changes
      if (validateAddressForm()) {
        setAddressData({ ...editedAddress });
        setIsAddressEditing(false);
        setAddressErrors({});
      }
    } else {
      // Start editing
      setEditedAddress({ ...addressData });
      setIsAddressEditing(true);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setEditedData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleAddressInputChange = (e) => {
    const { name, value } = e.target;
    setEditedAddress(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSectionChange = (section) => {
    setActiveSection(section);
    // Reset selected order when changing sections
    if (section === 'Orders & Returns') {
      setSelectedOrder(null);
      setActiveOrderTab('orders');
    }
  };
  
  const handleOrderSelect = (order) => {
    setSelectedOrder(order);
  };
  
  const handleOrderTabChange = (tab) => {
    setActiveOrderTab(tab);
    setSelectedOrder(null);
  };

  const renderProfileRow = (label, name, type = 'text') => {
    if (isEditing) {
      return (
        <div className="profile-row" key={name}>
          <label>{label}</label>
          {name === 'gender' ? (
            <select
              name={name}
              value={editedData[name]}
              onChange={handleInputChange}
              className="profile-input"
            >
              <option value="">Select Gender</option>
              <option value="MALE">Male</option>
              <option value="FEMALE">Female</option>
              <option value="OTHER">Other</option>
            </select>
          ) : (
            <input
              type={type}
              name={name}
              value={editedData[name]}
              onChange={handleInputChange}
              placeholder={`Enter ${label}`}
              className={`profile-input ${errors[name] ? 'error' : ''}`}
            />
          )}
          {errors[name] && <span className="error-message">{errors[name]}</span>}
        </div>
      );
    }
    return (
      <div className="profile-row" key={name}>
        <label>{label}</label>
        <span>{profileData[name] || 'Not added'}</span>
      </div>
    );
  };

  const renderAddressRow = (label, name, type = 'text', options = null) => {
    if (isAddressEditing) {
      return (
        <div className="profile-row" key={name}>
          <label>{label}</label>
          {options ? (
            <select
              name={name}
              value={editedAddress[name]}
              onChange={handleAddressInputChange}
              className="profile-input"
            >
              <option value="">Select {label}</option>
              {options.map(option => (
                <option key={option.value} value={option.value}>{option.label}</option>
              ))}
            </select>
          ) : (
            <input
              type={type}
              name={name}
              value={editedAddress[name]}
              onChange={handleAddressInputChange}
              placeholder={`Enter ${label}`}
              className={`profile-input ${addressErrors[name] ? 'error' : ''}`}
            />
          )}
          {addressErrors[name] && <span className="error-message">{addressErrors[name]}</span>}
        </div>
      );
    }
    return (
      <div className="profile-row" key={name}>
        <label>{label}</label>
        <span>{addressData[name] || 'Not added'}</span>
      </div>
    );
  };

  const sidebarSections = [
    {
      items: [
        'Profile',
        'Addresses',
        'Orders & Returns'
      ]
    }
  ];

  const indianStates = [
    { value: 'Andhra Pradesh', label: 'Andhra Pradesh' },
    { value: 'Arunachal Pradesh', label: 'Arunachal Pradesh' },
    { value: 'Assam', label: 'Assam' },
    { value: 'Bihar', label: 'Bihar' },
    { value: 'Chhattisgarh', label: 'Chhattisgarh' },
    { value: 'Goa', label: 'Goa' },
    { value: 'Gujarat', label: 'Gujarat' },
    { value: 'Haryana', label: 'Haryana' },
    { value: 'Himachal Pradesh', label: 'Himachal Pradesh' },
    { value: 'Jharkhand', label: 'Jharkhand' },
    { value: 'Karnataka', label: 'Karnataka' },
    { value: 'Kerala', label: 'Kerala' },
    { value: 'Madhya Pradesh', label: 'Madhya Pradesh' },
    { value: 'Maharashtra', label: 'Maharashtra' },
    { value: 'Manipur', label: 'Manipur' },
    { value: 'Meghalaya', label: 'Meghalaya' },
    { value: 'Mizoram', label: 'Mizoram' },
    { value: 'Nagaland', label: 'Nagaland' },
    { value: 'Odisha', label: 'Odisha' },
    { value: 'Punjab', label: 'Punjab' },
    { value: 'Rajasthan', label: 'Rajasthan' },
    { value: 'Sikkim', label: 'Sikkim' },
    { value: 'Tamil Nadu', label: 'Tamil Nadu' },
    { value: 'Telangana', label: 'Telangana' },
    { value: 'Tripura', label: 'Tripura' },
    { value: 'Uttar Pradesh', label: 'Uttar Pradesh' },
    { value: 'Uttarakhand', label: 'Uttarakhand' },
    { value: 'West Bengal', label: 'West Bengal' },
    { value: 'Delhi', label: 'Delhi' }
  ];

  const addressTypes = [
    { value: 'HOME', label: 'Home' },
    { value: 'OFFICE', label: 'Office' },
    { value: 'OTHER', label: 'Other' }
  ];

  return (
    <div className="profile-page">
      <div className="sidebar2">
        <div className="sidebar-section">
          <h3>Account</h3>
        </div>
        
        {sidebarSections.map((section, index) => (
          <div key={index} className="sidebar-section">
            <ul>
              {section.items.map((item) => (
                <li
                  key={item}
                  className={activeSection === item ? 'active' : ''}
                  onClick={() => handleSectionChange(item)}
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      
      {activeSection === 'Profile' && (
        <div className="profile-content2">
          <div className="profile-header">
            <h2>Profile Details</h2>
          </div>
          
          <div className="profile-details">
            {renderProfileRow('Full Name', 'fullName')}
            {renderProfileRow('Mobile Number', 'mobileNumber', 'tel')}
            {renderProfileRow('Email ID', 'emailId', 'email')}
            {renderProfileRow('Gender', 'gender')}
            {renderProfileRow('Date of Birth', 'dateOfBirth', 'date')}
            {renderProfileRow('Location', 'location')}
            {renderProfileRow('Alternate Mobile', 'alternateMobile', 'tel')}
            {renderProfileRow('Hint Name', 'hintName')}
          </div>
          
          <button
            className={`edit-button ${isEditing && !isDataComplete ? 'disabled' : ''}`}
            onClick={handleEditToggle}
            disabled={isEditing && !isDataComplete}
          >
            {isEditing ? 'SAVE' : 'EDIT'}
          </button>
        </div>
      )}
      
      {activeSection === 'Addresses' && (
        <div className="profile-content2">
          <div className="profile-header">
            <h2>Address Details</h2>
          </div>
          
          <div className="profile-details">
            {renderAddressRow('House No Flat No', 'houseNo')}
            {renderAddressRow('Building Name', 'buildingName')}
            {renderAddressRow('Road Name', 'roadName')}
            {renderAddressRow('Area', 'area')}
            {renderAddressRow('Colony', 'colony')}
            {renderAddressRow('City', 'city')}
            {renderAddressRow('State', 'state', 'text', indianStates)}
            {renderAddressRow('Pincode', 'pincode', 'text')}
            {renderAddressRow('Address Type', 'addressType', 'text', addressTypes)}
          </div>
          
          <button
            className={`edit-button ${isAddressEditing && !isAddressComplete ? 'disabled' : ''}`}
            onClick={handleAddressEditToggle}
            disabled={isAddressEditing && !isAddressComplete}
          >
            {isAddressEditing ? 'SAVE' : 'EDIT'}
          </button>
        </div>
      )}
      
      {activeSection === 'Orders & Returns' && (
        <div className="profile-content2">
          <div className="profile-header">
            <h2>Orders & Returns</h2>
            <div className="order-tabs">
              <button 
                className={`tab-button ${activeOrderTab === 'orders' ? 'active' : ''}`}
                onClick={() => handleOrderTabChange('orders')}
              >
                My Orders
              </button>
              <button 
                className={`tab-button ${activeOrderTab === 'returns' ? 'active' : ''}`}
                onClick={() => handleOrderTabChange('returns')}
              >
                My Returns
              </button>
            </div>
          </div>
          
          {!selectedOrder && activeOrderTab === 'orders' && (
            <div className="orders-list">
              <h3>Your Orders ({ordersData.length})</h3>
              {ordersData.map(order => (
                <div key={order.id} className="order-card" onClick={() => handleOrderSelect(order)}>
                  <div className="order-header">
                    <div className="order-info">
                      <span className="order-id">Order #{order.id}</span>
                      <span className="order-date">Placed on: {new Date(order.date).toLocaleDateString()}</span>
                    </div>
                    <div className="order-status">{order.status}</div>
                  </div>
                  <div className="order-summary">
                    <div className="order-items-preview">
                      {order.items.map(item => (
                        <div key={item.id} className="order-item-preview">
                          <div className="item-image-placeholder"></div>
                          <div className="item-brief">
                            <div className="item-name">{item.name}</div>
                            <div className="item-qty">Qty: {item.quantity}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="order-total">
                      <span>Total: ₹{order.totalAmount}</span>
                      <button className="view-details-btn">View Details</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
          
          {!selectedOrder && activeOrderTab === 'returns' && (
            <div className="returns-list">
              <h3>Your Returns ({returnsData.length})</h3>
              {returnsData.map(returnItem => (
                <div key={returnItem.id} className="return-card" onClick={() => handleOrderSelect(returnItem)}>
                  <div className="return-header">
                    <div className="return-info">
                      <span className="return-id">Return #{returnItem.id}</span>
                      <span className="return-date">Requested on: {new Date(returnItem.date).toLocaleDateString()}</span>
                      <span className="order-reference">For Order: #{returnItem.orderId}</span>
                    </div>
                    <div className="return-status">{returnItem.status}</div>
                  </div>
                  <div className="return-summary">
                    <div className="return-items-preview">
                      {returnItem.items.map(item => (
                        <div key={item.id} className="return-item-preview">
                          <div className="item-image-placeholder"></div>
                          <div className="item-brief">
                            <div className="item-name">{item.name}</div>
                            <div className="item-qty">Qty: {item.quantity}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="return-details">
                      <div className="return-reason">Reason: {returnItem.reason}</div>
                      <div className="refund-amount">Refund: ₹{returnItem.refundAmount}</div>
                      <button className="view-details-btn">View Details</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
          
          {selectedOrder && activeOrderTab === 'orders' && (
            <div className="order-details">
              <button className="back-button" onClick={() => setSelectedOrder(null)}>
                &larr; Back to Orders
              </button>
              
              <div className="order-info-header">
                <h3>Order #{selectedOrder.id}</h3>
                <div className="order-meta">
                  <span>Placed on: {new Date(selectedOrder.date).toLocaleDateString()}</span>
                  <span className="order-status-badge">{selectedOrder.status}</span>
                </div>
              </div>
              
              <div className="order-items-section">
                <h4>Order Items</h4>
                <div className="order-items-list">
                  {selectedOrder.items.map(item => (
                    <div key={item.id} className="order-item">
                      <div className="item-image-placeholder"></div>
                      <div className="item-details">
                        <div className="item-name">{item.name}</div>
                        <div className="item-price">₹{item.price}</div>
                        <div className="item-quantity">Quantity: {item.quantity}</div>
                      </div>
                      <div className="item-total">
                        ₹{item.price * item.quantity}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="delivery-info">
                <h4>Delivery Information</h4>
                <div className="delivery-address">
                  <div>{selectedOrder.deliveryAddress.name}</div>
                  <div>{selectedOrder.deliveryAddress.line1}</div>
                  {selectedOrder.deliveryAddress.line2 && <div>{selectedOrder.deliveryAddress.line2}</div>}
                  <div>{selectedOrder.deliveryAddress.city}, {selectedOrder.deliveryAddress.state} - {selectedOrder.deliveryAddress.pincode}</div>
                  <div>Phone: {selectedOrder.deliveryAddress.phone}</div>
                </div>
              </div>
              
              <div className="payment-summary">
                <h4>Payment Summary</h4>
                <div className="payment-details">
                  <div className="payment-row">
                    <span>Payment Method</span>
                    <span>{selectedOrder.paymentMethod}</span>
                  </div>
                  <div className="payment-row">
                    <span>Subtotal</span>
                    <span>₹{selectedOrder.totalAmount}</span>
                  </div>
                  <div className="payment-row">
                    <span>Shipping</span>
                    <span>Free</span>
                  </div>
                  <div className="payment-row total">
                    <span>Total</span>
                    <span>₹{selectedOrder.totalAmount}</span>
                  </div>
                </div>
              </div>
              
              {selectedOrder.status === 'Delivered' && (
                <div className="order-actions">
                  <button className="return-btn">Return or Exchange</button>
                  <button className="download-invoice-btn">Download Invoice</button>
                </div>
              )}
            </div>
          )}
          
          {selectedOrder && activeOrderTab === 'returns' && (
            <div className="return-details">
              <button className="back-button" onClick={() => setSelectedOrder(null)}>
                &larr; Back to Returns
              </button>
              
              <div className="return-info-header">
                <h3>Return #{selectedOrder.id}</h3>
                <div className="return-meta">
                  <span>Requested on: {new Date(selectedOrder.date).toLocaleDateString()}</span>
                  <span className="return-status-badge">{selectedOrder.status}</span>
                </div>
                <div>For Order: #{selectedOrder.orderId}</div>
              </div>
              
              <div className="return-items-section">
                <h4>Returned Items</h4>
                <div className="return-items-list">
                  {selectedOrder.items.map(item => (
                    <div key={item.id} className="return-item">
                      <div className="item-image-placeholder"></div>
                      <div className="item-details">
                        <div className="item-name">{item.name}</div>
                        <div className="item-price">₹{item.price}</div>
                        <div className="item-quantity">Quantity: {item.quantity}</div>
                      </div>
                      <div className="item-total">
                        ₹{item.price * item.quantity}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="return-reason-section">
                <h4>Return Details</h4>
                <div className="reason-box">
                  <div className="reason-label">Reason for Return:</div>
                  <div className="reason-text">{selectedOrder.reason}</div>
                </div>
              </div>
              
              <div className="refund-summary">
                <h4>Refund Summary</h4>
                <div className="refund-details">
                  <div className="refund-row">
                    <span>Refund Amount</span>
                    <span>₹{selectedOrder.refundAmount}</span>
                  </div>
                  <div className="refund-row">
                    <span>Refund Method</span>
                    <span>Original Payment Method</span>
                  </div>
                </div>
              </div>
              
              <div className="return-timeline">
                <h4>Return Status Updates</h4>
                <div className="timeline-item active">
                  <div className="timeline-point"></div>
                  <div className="timeline-content">
                    <span className="timeline-date">Feb 20, 2025</span>
                    <div className="timeline-title">Return Requested</div>
                  </div>
                </div>
                <div className="timeline-item active">
                  <div className="timeline-point"></div>
                  <div className="timeline-content">
                    <span className="timeline-date">Feb 22, 2025</span>
                    <div className="timeline-title">Return Approved</div>
                  </div>
                </div>
                <div className="timeline-item">
                  <div className="timeline-point"></div>
                  <div className="timeline-content">
                    <span className="timeline-date">Pending</span>
                    <div className="timeline-title">Refund Processed</div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
      
      {activeSection !== 'Profile' && activeSection !== 'Addresses' && activeSection !== 'Orders & Returns' && (
        <div className="profile-content2">
          <div className="profile-header">
            <h2>{activeSection}</h2>
          </div>
          <p>This section is under development. Coming soon!</p>
        </div>
      )}
    </div>
  );
};

export default Profile;