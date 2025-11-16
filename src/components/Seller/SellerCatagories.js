import React, { useState } from 'react';
import { ShoppingBag, Truck, CreditCard, TrendingUp, Smartphone, HelpCircle, UserPlus } from 'lucide-react';
import './SellerCatagories.css';

const SellerCatagories = () => {
  const [activeCatagory, setActiveCatagory] = useState('create-account');

  const catagories = [
    { 
      id: 'create-account',
      title: 'Create Account',
      icon: UserPlus
    },
    { 
      id: 'list-products',
      title: 'List Products',
      icon: ShoppingBag
    },
    { 
      id: 'storage-shipping',
      title: 'Storage & Shipping',
      icon: Truck
    },
    { 
      id: 'receive-payments',
      title: 'Receive Payments',
      icon: CreditCard
    },
    { 
      id: 'grow-faster',
      title: 'Grow Faster',
      icon: TrendingUp
    },
    { 
      id: 'seller-app',
      title: 'Seller App',
      icon: Smartphone
    },
    { 
      id: 'help-support',
      title: 'Help & Support',
      icon: HelpCircle
    }
  ];

  const catagoryContent = {
    'create-account': {
      title: 'Create Your Seller Account',
      content: (
        <div className="content-wrapper">
          <div className="intro-text">
            <p>
              Creating your DEST INDIA seller account is a quick process, taking less than 10 minutes. 
              Get started with just 3 documents and reach millions of customers across India.
            </p>
          </div>

          <div className="required-docs">
            <h3>Required Documents</h3>
            <ul>
              <li>
                <div className="number-circle">1</div>
                <div>
                  <h4>GSTIN</h4>
                  <p>Goods and Services Tax Identification Number</p>
                </div>
              </li>
              <li>
                <div className="number-circle">2</div>
                <div>
                  <h4>PAN Card</h4>
                  <p>For business verification</p>
                </div>
              </li>
              <li>
                <div className="number-circle">3</div>
                <div>
                  <h4>Bank Account</h4>
                  <p>Active account details for receiving payments</p>
                </div>
              </li>
            </ul>
          </div>

          <div className="gstin-section">
            <div className="gstin-header">
              <h3>Don't have a GSTIN?</h3>
              <div className="easy-tag">Easy Process</div>
            </div>
            
            <div className="gstin-steps">
              <div className="step-card">
                <div className="step-number">
                  <span>1</span>
                </div>
                <h4>Register at GST Portal</h4>
                <p>Visit www.gst.gov.in to begin your registration process</p>
                <div className="learn-more">Quick Registration →</div>
              </div>
              
              <div className="step-card">
                <div className="step-number">
                  <span>2</span>
                </div>
                <h4>Fill Application</h4>
                <p>Complete the GST registration form with your business details</p>
                <div className="learn-more">View Requirements →</div>
              </div>
              
              <div className="step-card">
                <div className="step-number">
                  <span>3</span>
                </div>
                <h4>Submit & Verify</h4>
                <p>Submit your application and complete verification</p>
                <div className="learn-more">Learn More →</div>
              </div>
            </div>
          </div>

          <div className="info-note">
            <p>
              * The GSTIN registration process typically takes 3-5 working days. 
              Make sure to keep all your business documents ready for a smooth registration process.
            </p>
          </div>
        </div>
      )
    },
    'list-products': {
      title: 'List Your Products',
      content: (
        <div className="content-section">
          <div className="catagory-card">
            <h3>Popular Catagories</h3>
            <div className="catagory-grid">
              {[
                'Womens & Fashion',
                'Mens & Fashion',
                'Kids & Ware',
                'Home & Kitchen',
                'Beauty',
                'Furniture'
              ].map((catagory) => (
                <div key={catagory} className="catagory-item">
                  <p>{catagory}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )
    },
    'storage-shipping': {
      title: 'Storage & Shipping Solutions',
      content: (
        <div className="content-section">
          <div className="shipping-card">
            <h3>Shipping Options</h3>
            <div className="shipping-grid">
              <div className="shipping-option">
                <h4>Dest India Assured</h4>
                <p>Premium shipping service with quality checks</p>
                <ul>
                  <li>Quality verification</li>
                  <li>Faster delivery</li>
                  <li>Better visibility</li>
                </ul>
              </div>
              <div className="shipping-option">
                <h4>Self-Ship</h4>
                <p>Manage your own shipping</p>
                <ul>
                  <li>Flexible fulfillment</li>
                  <li>Own delivery partners</li>
                  <li>Custom packaging</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      )
    },
    'receive-payments': {
      title: 'Payment Management',
      content: (
        <div className="content-section">
          <div className="payment-card">
            <h3>Payment Options</h3>
            <div className="payment-grid">
              <div className="payment-option">
                <h4>Regular Settlement</h4>
                <ul>
                  <li>7-14 days payment cycle</li>
                  <li>Direct bank transfer</li>
                  <li>Detailed statements</li>
                </ul>
              </div>
              <div className="payment-option">
                <h4>Express Payout</h4>
                <ul>
                  <li>Faster settlements</li>
                  <li>Priority processing</li>
                  <li>Premium feature</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      )
    },
    'grow-faster': {
      title: 'Grow Your Business',
      content: (
        <div className="content-section">
          <div className="growth-card">
            <h3>Growth Tools</h3>
            <div className="growth-grid">
              <div className="growth-tool">
                <h4>Analytics Dashboard</h4>
                <p>Track performance metrics</p>
              </div>
              <div className="growth-tool">
                <h4>Marketing Tools</h4>
                <p>Promote your products</p>
              </div>
              <div className="growth-tool">
                <h4>Business Insights</h4>
                <p>Data-driven decisions</p>
              </div>
            </div>
          </div>
        </div>
      )
    },
    'seller-app': {
      title: 'Mobile App Features',
      content: (
        <div className="content-section">
          <div className="app-card">
            <h3>Manage On The Go</h3>
            <div className="app-grid">
              <div className="app-feature">
                <h4>Order Management</h4>
                <ul>
                  <li>Real-time notifications</li>
                  <li>Quick order processing</li>
                  <li>Order tracking</li>
                </ul>
              </div>
              <div className="app-feature">
                <h4>Inventory Control</h4>
                <ul>
                  <li>Stock updates</li>
                  <li>Price management</li>
                  <li>Product listings</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      )
    },
    'help-support': {
      title: 'Help & Support',
      content: (
        <div className="content-section">
          <div className="support-card">
            <h3>Support Options</h3>
            <div className="support-grid">
              <div className="support-option">
                <h4>24/7 Support</h4>
                <ul>
                  <li>Chat support</li>
                  <li>Email assistance</li>
                  <li>Phone support</li>
                </ul>
              </div>
              <div className="support-option">
                <h4>Help Center</h4>
                <ul>
                  <li>Knowledge base</li>
                  <li>Video tutorials</li>
                  <li>FAQs</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      )
    }
  };

  return (
    <div className="seller-catagories">
      <div className="container">
        <div className="layout-grid">
          <nav className="sidebar1">
            {catagories.map((catagory) => {
              const Icon = catagory.icon;
              return (
                <button
                  key={catagory.id}
                  onClick={() => setActiveCatagory(catagory.id)}
                  className={`nav-button ${activeCatagory === catagory.id ? 'active' : ''}`}
                >
                  <Icon className="nav-icon" />
                  {catagory.title}
                </button>
              );
            })}
          </nav>

          <div className="content-area">
            <div className="content-container">
              <h2>{catagoryContent[activeCatagory].title}</h2>
              {catagoryContent[activeCatagory].content}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SellerCatagories;