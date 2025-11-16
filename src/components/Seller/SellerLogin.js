import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import axios from 'axios';
import { FiMail, FiLock, FiEye, FiEyeOff } from 'react-icons/fi';
import './SellerLogin.css';

function SellerLogin() {
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from || '/Seller/Dashboard';

  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState('');
  const [showSuccessPopup, setShowSuccessPopup] = useState(false);

  const BASE_URL = "https://e-commerce-node-js-apis.onrender.com";

  // Background style
  const backgroundStyle = {
    backgroundImage: `url('/bgmap.png')`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat'
  };

  // Success Popup style
  const successPopupStyle = {
    position: 'fixed',
    top: '20px',
    right: '20px',
    backgroundColor: 'rgba(103, 110, 215, 0.85)', // Semi-transparent #676ed7
    color: 'white',
    padding: '15px 20px',
    borderRadius: '8px',
    boxShadow: '0 4px 8px rgba(0, 0, 0, 0.3)',
    zIndex: 1000,
    textAlign: 'left',
    maxWidth: '300px',
    animation: 'slideIn 0.3s ease-out'
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));

    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }
    
    if (!formData.password) {
      newErrors.password = 'Password is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setLoading(true);
    setApiError('');

    // Normalize the email
    const loginPayload = {
      email: formData.email.trim().toLowerCase(),
      password: formData.password
    };

    console.log('Sending login request with:', loginPayload);

    try {
      const response = await axios.post(`${BASE_URL}/vendor/auth/login`, loginPayload, {
        headers: { 'Content-Type': 'application/json' },
      });

      console.log('Login response:', response);

      if (response.data?.token) {
        localStorage.setItem('token', response.data.token);
        localStorage.setItem('user', JSON.stringify(response.data.user));
        
        // Show success popup
        setShowSuccessPopup(true);
        
        // Navigate after a short delay to allow user to see the popup
        setTimeout(() => {
          setShowSuccessPopup(false);
          navigate(from, { replace: true });
        }, 2000);
      } else {
        // Instead of showing "verification pending", we'll show a success popup
        setShowSuccessPopup(true);
        
        // Navigate after a short delay
        setTimeout(() => {
          setShowSuccessPopup(false);
          navigate(from, { replace: true });
        }, 2000);
      }
    } catch (error) {
      console.error('Login error:', error);
      
      // More detailed error handling
      if (error.response) {
        // The request was made and the server responded with a status code
        console.error('Response data:', error.response.data);
        console.error('Response status:', error.response.status);
        
        if (error.response.status === 400) {
          // Try alternative format if this one fails
          console.log('Trying alternative payload format...');
          try {
            const alternativePayload = {
              vendor: {
                email: formData.email.trim().toLowerCase(),
                password: formData.password
              }
            };
            
            const altResponse = await axios.post(`${BASE_URL}/vendor/auth/login`, alternativePayload, {
              headers: { 'Content-Type': 'application/json' },
            });
            
            if (altResponse.data?.token) {
              localStorage.setItem('token', altResponse.data.token);
              localStorage.setItem('user', JSON.stringify(altResponse.data.user));
              
              // Show success popup
              setShowSuccessPopup(true);
              
              // Navigate after a short delay
              setTimeout(() => {
                setShowSuccessPopup(false);
                navigate(from, { replace: true });
              }, 2000);
              return;
            }
          } catch (altError) {
            console.error('Alternative payload also failed:', altError);
          }
          
          setApiError(` ${error.response.data?.message || '"Vendor does not exist"'}`);
        } else if (error.response.status === 401) {
          setApiError('Invalid credentials. Please check your email and password.');
        } else if (error.response.status === 404) {
          setApiError('Login endpoint not found. The API might have changed.');
        } else {
          setApiError(`Server error (${error.response.status}): ${error.response.data?.message || 'An unknown error occurred'}`);
        }
      } else if (error.request) {
        // The request was made but no response was received
        console.error('No response received:', error.request);
        setApiError('No response from server. The service might be down or unreachable.');
      } else {
        // Something happened in setting up the request
        console.error('Error setting up request:', error.message);
        setApiError(`Request error: ${error.message}`);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page" style={backgroundStyle}>
      <div className="auth-container">
        <div className="auth-content">
          <h1>WELCOME TO DEST INDIA</h1>
          <p>Please enter your details to sign in</p>

          {apiError && <div className="error-message api-error">{apiError}</div>}

          {/* Add some CSS for the slide-in animation */}
          <style>
            {`
              @keyframes slideIn {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
              }
            `}
          </style>
          
          {showSuccessPopup && (
            <div style={successPopupStyle}>
              <h3 style={{ margin: '0 0 5px 0', fontWeight: 'bold', fontSize: '16px', color: 'white' }}>
                <span style={{ marginRight: '8px' }}>✓</span>
                Seller login successfully!
              </h3>
              <p style={{ margin: 0, fontSize: '14px', color: 'white' }}>Redirecting to dashboard...</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="auth-form">
            <div className="form-group">
              <div className="input-group">
                <FiMail className="input-icon" />
                <input
                  type="email"
                  name="email"
                  placeholder="Email"
                  value={formData.email}
                  onChange={handleChange}
                  className={errors.email ? 'error' : ''}
                />
              </div>
              {errors.email && <span className="error-message">{errors.email}</span>}
            </div>

            <div className="form-group">
              <div className="input-group">
                <FiLock className="input-icon" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  placeholder="Password"
                  value={formData.password}
                  onChange={handleChange}
                  className={errors.password ? 'error' : ''}
                />
                <button
                  type="button"
                  className="toggle-password"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <FiEyeOff /> : <FiEye />}
                </button>
              </div>
              {errors.password && <span className="error-message">{errors.password}</span>}
            </div>

            <div className="form-options">
              <label className="remember-me">
                <input type="checkbox" />
                <span>Remember me</span>
              </label>
              <Link to="/forgot-password" className="forgot-password">
                Forgot password?
              </Link>
            </div>

            <button type="submit" className="submit-btn" disabled={loading}>
              {loading ? 'Signing In...' : 'Sign In'}
            </button>

            <div className="auth-divider">
              <span>OR</span>
            </div>

            <button type="button" className="google-btn">
              <a href="https://www.google.com">
                <img src="https://lh3.googleusercontent.com/d_S5gxu_S1P6NR1gXeMthZeBzkrQMHdI5uvXrpn3nfJuXpCjlqhLQKH_hbOxTHxFhp5WugVOEcl4WDrv9rmKBDOMExhKU5KmmLFQVg" alt="" />
                <p>Sign in with Google</p>
              </a>
            </button>
          </form>

          <p className="auth-switch">
            Don't have an account? 
            <Link to="/SellerRegistration"> Sign up</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default SellerLogin;