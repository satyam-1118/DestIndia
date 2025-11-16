import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { 
  Mail, Users, UserCircle, Package, ShoppingCart, BarChart2, 
  MapPin, FileText, BookOpen, CreditCard, LogOut 
} from 'lucide-react';
import './SellerDashboard.css';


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
            onClick={() => navigate('/')}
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
        
<div className="last-login">
  <span>last logged in.</span>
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

const SellerDashboard = () => {
  const navigate = useNavigate();

  const menuItems = [
    {
      title: 'User Management',
      description: 'Create and de-activate seller and slave logins, add users and modify user permissions',
      icon: <Users />,
      path: '/customers/all'
    },
    {
      title: 'Profile Management',
      description: 'View and edit your company profile details.',
      icon: <UserCircle />,
      path: '/MyAccount'
    },
    // {
    //   title: 'Slave OnBoarding',
    //   description: 'Add locations from where orders can be serviced',
    //   icon: <FileText />,
    //   path: '/slave-onboarding'
    // },
    {
      title: 'Product Listing',
      description: 'List your products with ease, either one at a time, in bulk or select from our existing catalogue',
      icon: <Package />,
      path: '/products/listed'
    },
    {
      title: 'Order Management',
      description: 'View and process your orders.',
      icon: <ShoppingCart />,
      path: '/orders/all'
    },
    {
      title: 'Inventory and Price Management',
      description: 'Update the inventory and price details of your listed products, either one at a time or in bulk',
      icon: <Package />,
      path: '/Seller/Inventory'
    },
    {
      title: 'Reports and Dashboards',
      description: 'View reports regarding your listed products and order management process',
      icon: <BarChart2 />,
      path: '/Seller/Reports'
    },
    // {
    //   title: 'Pincode Serviceability',
    //   description: 'Add and update the pincodes you want to serve customers at',
    //   icon: <MapPin />,
    //   path: '/pincode-serviceability'
    // },
    // {
    //   title: 'GST Master Setup',
    //   description: 'Set up the state-wise GST details of your listed products',
    //   icon: <FileText />,
    //   path: '/gst-setup'
    // },
    // {
    //   title: 'Training',
    //   description: 'Maximize your performance at the Seller Portal by learning all these tutorial',
    //   icon: <BookOpen />,
    //   path: '/training'
    // },
    {
      title: 'Payment Dashboard',
      description: 'Settlement and payout details',
      icon: <CreditCard />,
      path: '/Seller/finances'
    }
  ];

  return (
    <div className="dashboard-container">
      <TopHeader />
      <MainHeader />
      
      <main className="main-content">
        <div className="dashboard-grid">
          {menuItems.map((item, index) => (
            <div 
              key={index} 
              className="dashboard-card" 
              tabIndex={0}
              onClick={() => navigate(item.path)}
              onKeyPress={(e) => e.key === 'Enter' && navigate(item.path)}
              role="button"
              aria-label={`Navigate to ${item.title}`}
            >
              <div className="icon-wrapper">
                <div className="icon-container">
                  <div className="icon">{item.icon}</div>
                </div>
              </div>
              <div className="card-content">
                <h3 className="card-title">{item.title}</h3>
                <p className="card-description">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default SellerDashboard;