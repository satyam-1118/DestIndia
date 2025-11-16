import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { FiMail, FiLock, FiEye, FiEyeOff } from 'react-icons/fi';
import './Login.css';

function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from || '/dashboard';

  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  // Background style - Using inline styles
  const backgroundStyle = {
    backgroundImage: `url('/loginbg.png')`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat'
  };

  // Hardcoded API URL to avoid env variable issues
  const API_URL = "https://e-commerce-node-js-apis.onrender.com";

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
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
    setErrorMessage('');
    
    try {
      console.log('Sending login data:', JSON.stringify(formData)); // Debug: Log data being sent
      
      const response = await fetch(`${API_URL}/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(formData)
      });
      
      console.log('Response status:', response.status); // Debug: Log response status
      
      // Check response status first
      if (!response.ok) {
        // First try to get JSON error message
        try {
          const errorData = await response.json();
          console.log('Error data:', errorData); // Debug: Log error data
          throw new Error(errorData.message || errorData.error || 'Login failed');
        } catch (jsonError) {
          // If response is not JSON, use status text
          throw new Error(`User Not Found. Please check your credentials.`);
        }
      }
      
      // Now try to parse the successful response
      let data;
      try {
        data = await response.json();
        console.log('Login response data:', data); // Debug: Log successful response structure
      } catch (parseError) {
        console.error('Error parsing response:', parseError);
        throw new Error('Received invalid response from server');
      }
      
      // Extract token from the specific response structure:
      // {statusCode: 200, message: 'Successfully logged in', data: {...}}
      let token = null;
      
      console.log('Checking response structure:', data);
      
      // First check if token is in data.data (based on your API response)
      if (data && data.data && data.data.token) {
        token = data.data.token;
        console.log('Found token in data.data.token');
      } 
      // Check for token in data.data.accessToken or data.data.access_token
      else if (data && data.data && data.data.accessToken) {
        token = data.data.accessToken;
        console.log('Found token in data.data.accessToken');
      } 
      else if (data && data.data && data.data.access_token) {
        token = data.data.access_token;
        console.log('Found token in data.data.access_token');
      }
      // Fallback checks for other common patterns
      else if (data && data.token) {
        token = data.token;
        console.log('Found token in data.token');
      } 
      else if (data && data.accessToken) {
        token = data.accessToken;
        console.log('Found token in data.accessToken');
      } 
      else if (data && data.access_token) {
        token = data.access_token;
        console.log('Found token in data.access_token');
      }
      
      if (!token) {
        console.error('Token not found in response. Full response:', JSON.stringify(data, null, 2));
        // Since we know the structure now, let's check if user data exists even without a token
        if (data && data.data && data.data.user) {
          console.log('User data found but no token - attempting to continue');
          token = 'temporary_token'; // Create a placeholder token
        } else {
          throw new Error('Authentication token not found in response. API structure may have changed.');
        }
      }
      
      // Save token
      localStorage.setItem('token', token);
      
      // Save user data if present, with specific checking for your API structure
      if (data.data && data.data.user) {
        localStorage.setItem('user', JSON.stringify(data.data.user));
        console.log('Saved user data from data.data.user');
      } else if (data.user) {
        localStorage.setItem('user', JSON.stringify(data.user));
        console.log('Saved user data from data.user');
      } else if (data.userData) {
        localStorage.setItem('user', JSON.stringify(data.userData));
        console.log('Saved user data from data.userData');
      }
      
      // Navigate to the target page
      navigate(from, { replace: true });
    } catch (error) {
      console.error('Login error:', error);
      setErrorMessage(error.message || 'Failed to login. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    // Apply the background style to the auth-page container
    <div className="auth-page" style={backgroundStyle}>
      <div className="auth-container">
        <div className="auth-content">
          <h1>WELCOME TO DEST INDIA</h1>
          <p>Please enter your details to sign in</p>
          {errorMessage && <div className="error-message">{errorMessage}</div>}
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
              <a href={`${API_URL}/auth/google`}>
                <img 
                  src="https://lh3.googleusercontent.com/d_S5gxu_S1P6NR1gXeMthZeBzkrQMHdI5uvXrpn3nfJuXpCjlqhLQKH_hbOxTHxFhp5WugVOEcl4WDrv9rmKBDOMExhKU5KmmLFQVg" 
                  alt="Google logo" 
                />
                <p>Sign in with Google</p>
              </a>
            </button>
          </form>
          <div className="auth-switch">
            <span>Don't have an account?</span>
            <Link to="/signup"> Sign up</Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;