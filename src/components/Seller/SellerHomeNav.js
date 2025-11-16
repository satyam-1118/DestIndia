// SellerHomeNav.js
import React from 'react';
import './SellerHomeNav.css';

const SellerHomeNav = () => {
  // Add navigation function
  const navigateToSellerCategories = () => {
    window.location.href = '/seller-catagories';
  };

  return (
    <>
      <nav className="navbar-seller">
        <div className="navbar-container-seller">
          <div className="navbar-left-seller">
            <a href="/" className="logo">
              <img src="/logo.png" alt="Logo" className="logo-img" />
            </a>
            
            <div className="nav-menu-seller">
              <div className="nav-item-seller">
                <span onClick={navigateToSellerCategories} style={{ cursor: 'pointer' }}>Sell Online</span>
                <div className="dropdown-content-seller">
                  <a onClick={navigateToSellerCategories} style={{ cursor: 'pointer' }}>Create Account</a>
                  <a onClick={navigateToSellerCategories} style={{ cursor: 'pointer' }}>List Products</a>
                  <a onClick={navigateToSellerCategories} style={{ cursor: 'pointer' }}>Storage & Shipping</a>
                  <a onClick={navigateToSellerCategories} style={{ cursor: 'pointer' }}>Receive Payments</a>
                  <a onClick={navigateToSellerCategories} style={{ cursor: 'pointer' }}>Grow Faster</a>
                  <a onClick={navigateToSellerCategories} style={{ cursor: 'pointer' }}>Seller App</a>
                  <a onClick={navigateToSellerCategories} style={{ cursor: 'pointer' }}>Help & Support</a>
                </div>
              </div>

              <div className="nav-item-seller">
                <span>Fees and Commission</span>
                <div className="dropdown-content-common">
                  <a href="#">Payment Cycle</a>
                  <a href="#">Fee Type</a>
                  <a href="#">Calculate Gross Margin</a>
                </div>
              </div>

              <div className="nav-item-seller">
                <span>Grow</span>
                <div className="dropdown-content-seller">
                  <a href="#">FAssured badge</a>
                  <a href="#">Insights & Tools</a>
                  <a href="#">Flipkart Ads</a>
                  <a href="#">Flipkart Value Services</a>
                  <a href="#">Shopping Festivals</a>
                  <a href="#">Service Partners</a>
                </div>
              </div>

              <div className="nav-item-seller">
                <span>Learn</span>
                <div className="dropdown-content-common">
                  <a href="#">FAQs</a>
                  <a href="#">Seller Success Stories</a>
                  <a href="#">Seller Blogs</a>
                </div>
              </div>
            </div>
          </div>

          <div className="navbar-right1">
  <a href="/SellerLogin" className="btn-seller">Login</a>
  <a href="/SellerRegistration" className="btn-seller">Start Selling</a>
</div>

        </div>
      </nav>

      <div className="hero-section1">
        <div className="hero-content1">
          <div className="hero-left1">
            <h1>Become a Dest India Seller</h1>
            <h2>and sell to 50 Crore+ customers</h2>
            <div className="stats-container1">
              <div className="stat-card1">
                <span className="stat-number1">14 Lakh+</span>
                <span className="stat-text1">Seller community</span>
              </div>
              <div className="stat-card1">
                <span className="stat-number1">24×7</span>
                <span className="stat-text">Online Business</span>
              </div>
              <div className="stat-card1">
                <span className="stat-number1">7</span>
                <span className="stat-text1">days* payment</span>
              </div>
              <div className="stat-card1">
                <span className="stat-number1">19000+</span>
                <span className="stat-text1">Pincodes served</span>
              </div>
            </div>
          </div>
          <div className="hero-right1">
            <img src="seller2.png" alt="Seller Hero" />
          </div>
        </div>

        <div className="why-sell-section">
          <h2>Why do sellers love selling on <span className="highlight1">Dest India</span>?</h2>
          <p className="why-sell-desc">
            45 crore+ customers across India trust Dest India to be their number 1 online shopping destination. It is 
            no surprise that more than a million sellers trust their products to be made available 24×7 on Dest India.
          </p>
          
          <div className="benefits-container1">
            <div className="benefits-left1">
              <div className="benefit-card1">
                <div className="benefit-icon1">
                  <img src="https://static-assets-web.flixcart.com/fk-sp-static/images/prelogin/icons/__Opportunity.svg" alt="Opportunity" />
                </div>
                <div className="benefit-content1">
                  <h3>Opportunity</h3>
                  <p>45 crore+ of customers across 19000+ pincodes, and access to shopping festivals like The Big Billion Days, and more.</p>
                </div>
              </div>

              <div className="benefit-card1">
                <div className="benefit-icon1">
                  <img src="https://static-assets-web.flixcart.com/fk-sp-static/images/prelogin/icons/__Ease.svg" alt="Business" />
                </div>
                <div className="benefit-content1">
                  <h3>Ease of Doing Business</h3>
                  <p>Create your Dest India seller account in under 10 minutes with just 1 product and a valid GSTIN number.</p>
                </div>
              </div>

              <div className="benefit-card1">
                <div className="benefit-icon1">
                  <img src="https://static-assets-web.flixcart.com/fk-sp-static/images/prelogin/icons/__Growth.svg" alt="Growth" />
                </div>
                <div className="benefit-content1">
                  <h3>Growth</h3>
                  <p>Sellers see an average 2.8X spike in growth, 2.3X more visibility, and up to 5X growth in The Big Billion Days Sale.</p>
                </div>
              </div>

              <div className="benefit-card1">
                <div className="benefit-icon1">
                  <img src="https://static-assets-web.flixcart.com/fk-sp-static/images/prelogin/icons/__Support.svg" alt="Support" />
                </div>
                <div className="benefit-content1">
                  <h3>Additional Support</h3>
                  <p>Account management services, exclusive training programs, business insights, catalogue/photoshoot support, and more.</p>
                </div>
              </div>
            </div>
            
            <div className="benefits-right1">
              <img src="https://static-assets-web.flixcart.com/fk-sp-static/images/prelogin/images/shopsy_1_1.webp" alt="Seller in Saree" className="seller-image" />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default SellerHomeNav;