import React, { useState, useEffect } from 'react';
import { ChevronDown, Camera } from 'lucide-react';
import './MyAccount.css';

const MyAccount = () => {
  // View and Image States
  const [activeView, setActiveView] = useState('profile');
  const [profileImage, setProfileImage] = useState(() => {
    const savedImage = localStorage.getItem('profileImage');
    return savedImage || null;
  });
  const [isChangingImage, setIsChangingImage] = useState(false);
  const [tempImage, setTempImage] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Password Reset States
  const [showSuccessPopup, setShowSuccessPopup] = useState(false);
  const [passwords, setPasswords] = useState({
    existing: '',
    new: '',
    retype: ''
  });
  const [showPasswords, setShowPasswords] = useState({
    existing: false,
    new: false,
    retype: false
  });

  // Update breadcrumb based on active view
  useEffect(() => {
    const breadcrumbText = document.querySelector('.breadcrumb span:last-child');
    if (breadcrumbText) {
      breadcrumbText.textContent = activeView === 'profile' ? 'View Profile' : 'Reset Password';
    }
  }, [activeView]);

  // Image Handlers
  const handleImageUpload = (event) => {
    const file = event.target.files[0];
    if (file && file.type.startsWith('image/')) {
      if (file.size > 5242880) { // 5MB limit
        alert('File size should be less than 5MB');
        return;
      }
      const reader = new FileReader();
      reader.onload = () => {
        setTempImage(reader.result);
      };
      reader.readAsDataURL(file);
    } else {
      alert('Please select an image file');
    }
  };

  const handleSetProfileImage = () => {
    setProfileImage(tempImage);
    localStorage.setItem('profileImage', tempImage);
    setTempImage(null);
    setIsChangingImage(false);
    const fileInput = document.querySelector('input[type="file"]');
    if (fileInput) {
      fileInput.value = '';
    }
  };

  const handleRemoveImage = () => {
    setProfileImage(null);
    localStorage.removeItem('profileImage');
    setIsChangingImage(false);
    const fileInput = document.querySelector('input[type="file"]');
    if (fileInput) {
      fileInput.value = '';
    }
  };

  const handleChangeImage = () => {
    setIsChangingImage(true);
  };

  // Password Handlers
  const togglePasswordVisibility = (field) => {
    setShowPasswords(prev => ({
      ...prev,
      [field]: !prev[field]
    }));
  };

  const handlePasswordChange = (field, value) => {
    setPasswords(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleResetPassword = () => {
    if (passwords.new !== passwords.retype) {
      alert("New passwords don't match!");
      return;
    }
    if (passwords.existing === '') {
      alert("Please enter your existing password!");
      return;
    }
    if (passwords.new.length < 8) {
      alert("New password must be at least 8 characters long!");
      return;
    }

    // Simulating successful password reset
    setShowSuccessPopup(true);
    setPasswords({
      existing: '',
      new: '',
      retype: ''
    });
    setTimeout(() => {
      setShowSuccessPopup(false);
    }, 3000);
  };

  const handleResetForm = () => {
    setPasswords({
      existing: '',
      new: '',
      retype: ''
    });
    setShowPasswords({
      existing: false,
      new: false,
      retype: false
    });
  };

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  return (
    <div className="account-container">
      {/* Top Bar */}
      <div className="top-bar">
        <div className="top-bar-content">
          <div className="top-left">
            <span className="email-id">Email ID: parthsuryan99@gmail.com</span>
            <div className="download-links">
              <a href="#" className="download-link">
                <img src="/api/placeholder/16/16" alt="PDF" />
                Download Customer Safety Instructions
              </a>
              <a href="#" className="download-link">
                <img src="/api/placeholder/16/16" alt="PDF" />
                Download Seller Handbook Policy
              </a>
            </div>
          </div>
          <div className="top-right">
            {/* Additional top-right content if needed */}
          </div>
        </div>
      </div>

      {/* Header with Logo */}
      <div className="main-header">
        <div className="header-content">
          <div className="partner-logos">
            <img src="/logo.png" alt="Logo" className="logo-image" />
          </div>
        
          <div className="user-section">
            <div className="last-login">
              <span>Last logged in</span>
            </div>
            <div className="welcome-box">
              <div className="welcome-message">
                <div className="welcome-info">
                  <span className="welcome-text">Welcome ecommerce@kompanero.in!</span>
                  <span className="seller-id">Logged as Seller(27759)</span>
                </div>
                <div className="account-section">
                  <svg className="account-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                    <circle cx="12" cy="7" r="4" />
                  </svg>
                  <span className="account-text">My Account</span>
                </div>
              </div>
              <div className="score-section">
                Your score: 0.0 out of 5
                <a href="#" className="report-link">Click here to download report</a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="main-wrapper">
        {/* Mobile Menu Toggle Button */}
        <button className="mobile-menu-toggle" onClick={toggleMobileMenu}>
          <span>My Account</span>
          <ChevronDown size={20} />
        </button>
        
        {/* Sidebar */}
        <div className={`sidebar-container ${mobileMenuOpen ? 'mobile-open' : ''}`}>
          <div className="sidebar-header">
            <span>My Account</span>
            <ChevronDown size={20} />
          </div>
          <div className="sidebar-menu">
            <ul>
              <li 
                className={activeView === 'profile' ? 'active' : ''} 
                onClick={() => {
                  setActiveView('profile');
                  setMobileMenuOpen(false);
                }}
              >
                View Profile
              </li>
              <li 
                className={activeView === 'reset' ? 'active' : ''} 
                onClick={() => {
                  setActiveView('reset');
                  setMobileMenuOpen(false);
                }}
              >
                Reset Password
              </li>
            </ul>
          </div>
        </div>

        {/* Main Content */}
        <div className="profile-content">
          {activeView === 'profile' ? (
            <>
              <h2>View Profile</h2>
              <div className="profile-grid">
                {/* Profile Image Section */}
                <div className="profile-image-section">
                  <div className="image-placeholder">
                    {profileImage ? (
                      <img 
                        src={profileImage} 
                        alt="Profile" 
                        className="uploaded-image"
                      />
                    ) : tempImage ? (
                      <img 
                        src={tempImage} 
                        alt="Selected" 
                        className="uploaded-image"
                      />
                    ) : (
                      <Camera size={48} className="camera-icon" />
                    )}
                  </div>
                  <div className="upload-section">
                    {!isChangingImage && profileImage ? (
                      <div className="button-container">
                        <button 
                          className="change-image-button"
                          onClick={handleChangeImage}
                        >
                          Change Picture
                        </button>
                        <button 
                          className="remove-button"
                          onClick={handleRemoveImage}
                          title="Remove Profile Picture"
                        >
                          ✕
                        </button>
                      </div>
                    ) : tempImage ? (
                      <div className="button-container">
                        <button 
                          className="set-profile-button"
                          onClick={handleSetProfileImage}
                        >
                          Set as Profile Picture ↑
                        </button>
                      </div>
                    ) : (
                      <div className="button-container">
                        <label className="upload-button">
                          <span>{profileImage ? 'Select New Image' : 'Upload File'}</span>
                          <span>↑</span>
                          <input
                            type="file"
                            accept="image/*"
                            onChange={handleImageUpload}
                            className="hidden-input"
                          />
                        </label>
                      </div>
                    )}
                    <div className="upload-label">
                      User Profile/Image
                      <div className="file-size-note">Max file size: 5MB</div>
                    </div>
                  </div>
                </div>

                {/* Profile Details */}
                <div className="profile-details">
                  <div className="form-grid">
                    <div className="form-group">
                      <label>First Name *</label>
                      <input 
                        type="text" 
                        value="SAGS Leather Pvt Ltd" 
                        readOnly 
                        className="read-only-input"
                      />
                    </div>
                    <div className="form-group">
                      <label>Middle Name</label>
                      <input 
                        type="text" 
                        value="N/A" 
                        readOnly 
                        className="read-only-input"
                      />
                    </div>
                    <div className="form-group">
                      <label>Last Name *</label>
                      <input 
                        type="text" 
                        value="N/A" 
                        readOnly 
                        className="read-only-input"
                      />
                    </div>
                    <div className="form-group">
                      <label>Mobile No. *</label>
                      <input 
                        type="text" 
                        value="1234567890" 
                        readOnly 
                        className="read-only-input"
                      />
                    </div>
                    <div className="form-group">
                      <label>Email/Login Id *</label>
                      <input 
                        type="email" 
                        value="ecommerce@kompanero.in" 
                        readOnly 
                        className="read-only-input"
                      />
                    </div>
                    <div className="form-group">
                      <label>User Group *</label>
                      <input 
                        type="text" 
                        value="Seller" 
                        readOnly 
                        className="read-only-input"
                      />
                    </div>
                    <div className="form-group">
                      <label>Roles *</label>
                      <input 
                        type="text" 
                        value="SAGSLEATHERSUPERADMIN" 
                        readOnly 
                        className="read-only-input"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <>
              <h2>Reset Password</h2>
              <div className="reset-password-container">
                <div className="mandatory-text">(*) are mandatory fields.</div>
                
                <div className="reset-password-form">
                  <div className="form-group">
                    <label>Existing Password *</label>
                    <div className="password-input-container">
                      <input 
                        type={showPasswords.existing ? "text" : "password"}
                        placeholder="Enter Existing Password"
                        className="password-input"
                        value={passwords.existing}
                        onChange={(e) => handlePasswordChange('existing', e.target.value)}
                      />
                      <button 
                        type="button"
                        className="toggle-password"
                        onClick={() => togglePasswordVisibility('existing')}
                      >
                        {showPasswords.existing ? '👁️' : '👁️‍🗨️'}
                      </button>
                    </div>
                  </div>
                  
                  <div className="form-group">
                    <label>New Password *</label>
                    <div className="password-input-container">
                      <input 
                        type={showPasswords.new ? "text" : "password"}
                        placeholder="Enter New Password"
                        className="password-input"
                        value={passwords.new}
                        onChange={(e) => handlePasswordChange('new', e.target.value)}
                      />
                      <button 
                        type="button"
                        className="toggle-password"
                        onClick={() => togglePasswordVisibility('new')}
                      >
                        {showPasswords.new ? '👁️' : '👁️‍🗨️'}
                      </button>
                    </div>
                  </div>
                  
                  <div className="form-group">
                    <label>Retype Password *</label>
                    <div className="password-input-container">
                      <input 
                        type={showPasswords.retype ? "text" : "password"}
                        placeholder="Retype Password"
                        className="password-input"
                        value={passwords.retype}
                        onChange={(e) => handlePasswordChange('retype', e.target.value)}
                      />
                      <button 
                        type="button"
                        className="toggle-password"
                        onClick={() => togglePasswordVisibility('retype')}
                      >
                        {showPasswords.retype ? '👁️' : '👁️‍🗨️'}
                      </button>
                    </div>
                  </div>
                  
                  <div className="button-group">
                    <button className="submit-btn" onClick={handleResetPassword}>SUBMIT</button>
                    <button className="reset-btn" onClick={handleResetForm}>RESET</button>
                  </div>
                </div>
              </div>

              {/* Success Popup */}
              {showSuccessPopup && (
                <div className="success-popup">
                  <div className="success-content">
                    <div className="success-icon">✓</div>
                    <p>Password Reset Successfully!</p>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default MyAccount;