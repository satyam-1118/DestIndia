import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './signup.css';

// Separate Modal Component
const Modal = ({ isOpen, onClose, children }) => {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        {children}
      </div>
    </div>
  );
};

const Signup = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [gender, setGender] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState('');
  const [showOtpPopup, setShowOtpPopup] = useState(false);
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [verifying, setVerifying] = useState(false);
  const [resendDisabled, setResendDisabled] = useState(false);
  const [countdown, setCountdown] = useState(0);
  const navigate = useNavigate();

  // Background style - Using inline styles
  const backgroundStyle = {
    backgroundImage: "url('https://img.freepik.com/free-photo/computer-mouse-paper-bags-blue-background-top-view_169016-43523.jpg?t=st=1740742279~exp=1740745879~hmac=1314ae2934ad9e29abfe2651caadcd66a349fc9a7f2d937920aa7bee4a265347&w=2000')",
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat'
  };

  // Get the API_URL from environment variables
  const API_URL = "https://e-commerce-node-js-apis.onrender.com";

  useEffect(() => {
    let timer;
    if (countdown > 0) {
      timer = setInterval(() => {
        setCountdown(prev => prev - 1);
      }, 1000);
    } else {
      setResendDisabled(false);
    }
    return () => clearInterval(timer);
  }, [countdown]);

  // Effect to clear OTP when modal closes
  useEffect(() => {
    if (!showOtpPopup) {
      setOtp(['', '', '', '']);
    }
  }, [showOtpPopup]);

  const handleSignup = async (e) => {
    e.preventDefault();

    if (!name || !email || !password || !confirmPassword || !gender) {
      setError('All fields are required!');
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match!');
      return;
    }

    setError('');
    setSuccess('');
    setLoading(true);

    const payload = {
      name,
      email,
      gender,
      password
    };

    try {
      // Registration API integration
      const response = await fetch(`${API_URL}/auth/register`, {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(payload)
      });

      const data = await response.json();

      if (response.ok) {
        setShowOtpPopup(true);
        setLoading(false);
        setResendDisabled(true);
        setCountdown(60); // 30 seconds cooldown for resend
      } else {
        setError(data.messages || data.message || 'Registration failed. Please try again.');
        setLoading(false);
      }
    } catch (error) {
      console.error('Registration error:', error);
      setError('Network error. Please check your connection.');
      setLoading(false);
    }
  };

  const handleOtpChange = (index, value) => {
    // Only allow single digit numbers
    if (/^\d?$/.test(value)) {
      const newOtp = [...otp];
      newOtp[index] = value;
      setOtp(newOtp);

      // Move to next input only if a digit was entered (not on delete/backspace)
      if (value !== '' && index < 3) {
        const nextInput = document.getElementById(`otp-${index + 1}`);
        if (nextInput) nextInput.focus();
      }
    }
  };

  const handleKeyDown = (index, e) => {
    // If backspace is pressed and current input is empty, go to previous input
    if (e.key === 'Backspace' && otp[index] === '' && index > 0) {
      const prevInput = document.getElementById(`otp-${index - 1}`);
      if (prevInput) {
        prevInput.focus();
      }
    }
  };

  const handleResendOtp = async () => {
    if (resendDisabled) return;

    setError('');
    setResendDisabled(true);
    setCountdown(30); // 30 seconds cooldown

    try {
      // Resend OTP API integration
      const response = await fetch(`${API_URL}/auth/resend-otp`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          email: email,
          userType: 'USER',
          reason: 'REGISTRATION'
        })
      });

      const data = await response.json();
      console.log('Resend OTP response:', data);

      if (response.ok) {
        setSuccess('New OTP has been sent to your email!');
        setOtp(['', '', '', '']); // Clear OTP inputs
      } else {
        if (data.message === 'Too many attempts') {
          setError('Too many attempts. Please try again later.');
          setCountdown(60); // Longer cooldown for too many attempts
        } else {
          setError(data.message || data.messages || 'Failed to resend OTP. Please try again.');
          setResendDisabled(false);
          setCountdown(0);
        }
      }
    } catch (error) {
      console.error('Resend OTP error:', error);
      setError('Failed to resend OTP. Please check your connection.');
      setResendDisabled(false);
      setCountdown(0);
    }
  };

  const handleOtpVerification = async () => {
    const otpValue = otp.join('');
    if (otpValue.length !== 4) {
      setError('Please enter a valid 6-digit OTP');
      return;
    }

    setVerifying(true);
    setError('');

    try {
      // Verify OTP API integration
      const response = await fetch(`${API_URL}/auth/verify-otp`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          email: email,
          otp: otpValue,
          userType: 'USER'
        })
      });

      const data = await response.json();
      console.log('OTP verification response:', data);

      if (response.ok) {
        setSuccess('Account created successfully! Redirecting to login...');
        setShowOtpPopup(false);
        if (data.token) {
          localStorage.setItem('token', data.token);
        }
        setTimeout(() => {
          navigate('/login');
        }, 2000);
      } else {
        setError(data.message || data.messages || 'Invalid OTP. Please try again.');
        setResendDisabled(false);
        setCountdown(0);
      }
    } catch (error) {
      console.error('OTP verification error:', error);
      setError('Verification failed. Please check your connection and try again.');
      setResendDisabled(false);
      setCountdown(0);
    } finally {
      setVerifying(false);
    }
  };

  const handleCloseModal = () => {
    setShowOtpPopup(false);
    setOtp(['', '', '', '']);
  };

  return (
    // Apply the background style to the signup container
    <div className="signup-container" style={backgroundStyle}>
      <div className="signup-wrapper">
        <h2 className="signup-title">Create an Account</h2>
        
        <form onSubmit={handleSignup} className="signup-form">
          {error && <div className="form-error">{error}</div>}
          {success && <div className="form-success">{success}</div>}

          <div className="form-group">
            <label className="form-label">Full Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="form-input"
              placeholder="Enter your full name"
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Gender</label>
            <select 
              value={gender} 
              onChange={(e) => setGender(e.target.value)}
              className="form-select"
              required
            >
              <option value="">Select Gender</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="form-input"
              placeholder="Enter your email"
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="form-input"
              placeholder="Enter your password"
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Confirm Password</label>
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="form-input"
              placeholder="Confirm your password"
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="signup-button"
          >
            {loading ? 'Signing Up...' : 'Sign Up'}
          </button>
        </form>

        <div className="login-link">
          <p>
            Already have an account?{' '}
            <a href="/login">Login</a>
          </p>
        </div>
      </div>

      <Modal isOpen={showOtpPopup} onClose={handleCloseModal}>
        <div className="otp-dialog">
          <h3 className="otp-title">Enter Verification Code</h3>
          
          <div>
            <p className="otp-description">
              Please enter the 4-digit code sent to your email address
            </p>
            
            <div className="otp-input-container">
              {otp.map((digit, index) => (
                <input
                  key={index}
                  id={`otp-${index}`}
                  type="text"
                  inputMode="numeric"
                  maxLength="1"
                  value={digit}
                  onChange={(e) => handleOtpChange(index, e.target.value)}
                  onKeyDown={(e) => handleKeyDown(index, e)}
                  className="otp-input"
                  autoComplete="new-password"
                  autoCapitalize="none"
                  autoCorrect="off"
                  spellCheck="false"
                  data-form-type="other"
                  onPaste={(e) => e.preventDefault()}
                  onDrop={(e) => e.preventDefault()}
                />
              ))}
            </div>

            {error && (
              <div className="otp-error">
                {error}
              </div>
            )}

            {success && (
              <div className="otp-success">
                {success}
              </div>
            )}

            <div className="otp-actions">
              <button
                onClick={handleCloseModal}
                className="otp-cancel-button"
              >
                Cancel
              </button>
              <button
                onClick={handleOtpVerification}
                disabled={verifying}
                className="otp-verify-button"
              >
                {verifying ? 'Verifying...' : 'Verify'}
              </button>
            </div>

            <div className="resend-otp">
              <button
                onClick={handleResendOtp}
                disabled={resendDisabled}
                className="resend-button"
              >
                {resendDisabled 
                  ? `Resend OTP in ${countdown}s` 
                  : 'Resend OTP'}
              </button>
            </div>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default Signup;