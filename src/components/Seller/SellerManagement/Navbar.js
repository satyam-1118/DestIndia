import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { 
  Mail, UserCircle, FileText, LogOut 
} from 'lucide-react';
import '../SellerDashboard.css';

const TopHeader = () => {
  const navigate = useNavigate();

  const handleDownload = (type) => {
    // Handle different download types
    console.log(`Downloading ${type}`);
  };

  return (
    <div className="top-header">
      <div className="top-header-content">
        <div className="left-section">
          <div className="email-info" onClick={() => navigate('/support')} role="button" tabIndex={0}>
            <Mail className="icon" />
            <span>Email ID: partnersupport@destindia.com</span>
          </div>
          <div className="download-links">
            <button 
              className="download-link" 
              onClick={() => handleDownload('customer-safety')}
            >
              <FileText className="icon pdf-icon" />
              <span>Download Customer Safety Instructions</span>
            </button>
            <button 
              className="download-link"
              onClick={() => handleDownload('seller-safety')}
            >
              <FileText className="icon pdf-icon" />
              <span>Download Seller Safety Instructions</span>
            </button>
            <button 
              className="download-link"
              onClick={() => handleDownload('helpdesk-policy')}
            >
              <FileText className="icon pdf-icon" />
              <span>Download Seller Helpdesk Policy</span>
            </button>
          </div>
          <button 
            className="account-btn"
            onClick={() => navigate('/MyAccount')}
          >
            <UserCircle className="icon" />
            <span>My Account</span>
          </button>
          <button 
            className="logout-btn"
            onClick={() => navigate('/logout')}
          >
            <LogOut className="icon" />
            <span>Logout</span>
          </button>
        </div>
      </div>
    </div>
  );
};

const MainHeader = () => {
  const navigate = useNavigate();

  return (
    <header className="main-header">
      <div className="header-content">
        <div className="header-wrapper">
          <div className="logo-section">
            <img 
              src="/logo.png" 
              alt="Dest India" 
              className="company-logo" 
              onClick={() => navigate('/sellerDashboard')}
              style={{ cursor: 'pointer' }}
            />
            <div className="profile-progress">
              <div className="progress-bar">
                <div className="progress-fill"></div>
              </div>
              <p className="progress-text">Profile Completed</p>
            </div>
            <div className="last-login">
              <span>last logged in</span>
            </div>
          </div>
          <div className="header-info">
            <div className="user-info">
              <span className="welcome-text">Welcome ecommerce@kompanero.in !</span>
              <span className="seller-id">Logged as Seller(127799)</span>
            </div>
            <div className="score-section">
              <div>Your score: 0.0 out of 5</div>
              <Link to="/reports/detailed" className="report-link">
                Click here to download detailed report
              </Link>
            </div>
            <img 
              src="/api/placeholder/40/40" 
              alt="Seller Icon" 
              className="seller-icon"
              onClick={() => navigate('/profile')}
              style={{ cursor: 'pointer' }}
            />
          </div>
        </div>
      </div>
    </header>
  );
};

const Header = () => {
  return (
    <div>
      <TopHeader />
      <MainHeader />
    </div>
  );
};

export default Header;