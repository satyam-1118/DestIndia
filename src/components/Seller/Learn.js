import React, { useState } from 'react';
import { HelpCircle, Users, BookOpen } from 'lucide-react';
import './SellerCatagories.css';


const Learn = () => {
  const [activeCatagory, setActiveCatagory] = useState('FAQs');

  const catagories = [
    { 
      id: 'FAQs',
      title: 'FAQs',
      icon: HelpCircle
    },
    { 
      id: 'Seller Success Stories',
      title: 'Seller Success Stories',
      icon: Users
    },
    { 
      id: 'Seller Blogs',
      title: 'Seller Blogs',
      icon: BookOpen
    }
  ];

  const catagoryContent = {
    'FAQs': {
      title: 'Frequently Asked Questions',
      content: (
        <div>
          <div>
            <h3>Getting Started</h3>
            <div className="faq-item">
              <h4>How do I register as a seller on Dest India?</h4>
              <p>
                Registration is simple and straightforward. Visit the Dest India Seller page, click on "Start Selling," and follow the step-by-step process. You'll need to provide basic business information, tax details, and bank account information to complete your registration.
              </p>
            </div>
            
            <div className="faq-item">
              <h4>What documents do I need to become a seller?</h4>
              <p>
                To register as a seller, you'll need:
                <br/><br/>
                • GSTIN (Goods and Services Tax Identification Number)<br/>
                • PAN Card (Personal or Business)<br/>
                • Bank account details<br/>
                • Business address proof<br/>
                • ID proof of the business owner
              </p>
            </div>
            
            <div className="faq-item">
              <h4>How long does the registration process take?</h4>
              <p>
                Once you've submitted all required documents correctly, the verification process typically takes 3-7 business days. You'll receive email notifications about your application status and any additional information that might be needed.
              </p>
            </div>
          </div><br/>

          <div>
            <h3>Listing and Inventory</h3>
            <div className="faq-item">
              <h4>How do I list my products on Dest India?</h4>
              <p>
                After your seller account is approved, you can list products through the seller dashboard. You can add products individually or use bulk upload options. Make sure to include high-quality images, detailed descriptions, and accurate pricing information for each listing.
              </p>
            </div>
            
            <div className="faq-item">
              <h4>How many products can I list?</h4>
              <p>
                There is no strict limit on the number of products you can list. However, new sellers might have category-specific limits that increase as they build a positive selling history on the platform.
              </p>
            </div>
            
            <div className="faq-item">
              <h4>How do I manage my inventory?</h4>
              <p>
                Dest India provides comprehensive inventory management tools in the seller dashboard. You can update stock quantities, set low stock alerts, and track inventory levels across different warehouses if you're using Fulfillment by Dest India.
              </p>
            </div>
          </div><br/>

          <div>
            <h3>Payments and Fees</h3>
            <div className="faq-item">
              <h4>When and how will I receive my payments?</h4>
              <p>
                Payments are processed based on your seller tier level. Typically, payments are initiated 7-14 days after product dispatch and directly deposited to your registered bank account. You can track all payment details in the payments section of your seller dashboard.
              </p>
            </div>
            
            <div className="faq-item">
              <h4>What fees will I be charged?</h4>
              <p>
                Dest India charges two main types of fees: a category-specific commission fee (percentage of selling price) and fixed fees that vary based on your seller tier and fulfillment type. Additional fees may apply for shipping, returns handling, and optional services.
              </p>
            </div>
            
            <div className="faq-item">
              <h4>How are returns and refunds handled?</h4>
              <p>
                When a customer initiates a return, you'll receive a notification. For Fulfillment by Dest India orders, Dest India handles the return logistics. For self-shipped orders, you'll need to coordinate with the customer for the return. Refunds are processed once the returned item is received and inspected.
              </p>
            </div>
          </div>
        </div>
      )
    },
    'Seller Success Stories': {
      title: 'Seller Success Stories',
      content: (
        <div className="content-section">
          <div className="success-story">
            <h3>Artisan Crafts to National Recognition</h3>
            <div className="story-meta">
              <span className="seller-name">Priya Sharma | Handcrafted Treasures</span>
              <span className="seller-location">Jaipur, Rajasthan</span>
            </div>
            <p>
              "I started with just five product listings of traditional Rajasthani handicrafts. Before Dest India, my market was limited to local tourists and a few boutique stores. Within six months of joining the platform, my monthly sales increased tenfold, and I now ship to customers across the country. The visibility that Dest India provided helped me preserve our cultural craftsmanship while building a sustainable business."
            </p>
            <div className="success-metrics">
              <div className="metric">
                <strong>1500%</strong>
                <span>Revenue Growth</span>
              </div>
              <div className="metric">
                <strong>28</strong>
                <span>New Artisans Employed</span>
              </div>
              <div className="metric">
                <strong>All India</strong>
                <span>Market Reach</span>
              </div>
            </div>
          </div><br/>

          <div className="success-story">
            <h3>From Garage Startup to National Brand</h3>
            <div className="story-meta">
              <span className="seller-name">Vikram & Aditya Patel | TechAccessories</span>
              <span className="seller-location">Ahmedabad, Gujarat</span>
            </div>
            <p>
              "We were two engineering graduates with a passion for creating innovative smartphone accessories. We began operations from our garage with minimal investment. Dest India's seller-friendly policies and nationwide logistics network allowed us to compete with established brands. The platform's tools helped us identify trending products and optimize pricing. Today, we operate from a 5,000 sq ft facility with 35 employees and are recognized as a leading accessory brand."
            </p>
            <div className="success-metrics">
              <div className="metric">
                <strong>₹1.8 Cr+</strong>
                <span>Annual Revenue</span>
              </div>
              <div className="metric">
                <strong>35</strong>
                <span>Team Members</span>
              </div>
              <div className="metric">
                <strong>200+</strong>
                <span>Products</span>
              </div>
            </div>
          </div><br/>

          <div className="success-story">
            <h3>Traditional Family Business Goes Digital</h3>
            <div className="story-meta">
              <span className="seller-name">Anand Textiles | Managed by Rohit Anand</span>
              <span className="seller-location">Salem, Tamil Nadu</span>
            </div>
            <p>
              "Our family has been in the textile business for three generations, but we were struggling to compete with modern retail chains. Joining Dest India transformed our business outlook. The platform's structured approach to online selling and the Fulfillment by Dest India program helped us overcome our logistics and digital marketing challenges. Our 80-year-old brand now reaches young customers across the country, and we've expanded our product range based on analytics and customer feedback."
            </p>
            <div className="success-metrics">
              <div className="metric">
                <strong>320%</strong>
                <span>Business Growth</span>
              </div>
              <div className="metric">
                <strong>4.7/5</strong>
                <span>Seller Rating</span>
              </div>
              <div className="metric">
                <strong>12,000+</strong>
                <span>Monthly Orders</span>
              </div>
            </div>
          </div>
        </div>
      )
    },
    'Seller Blogs': {
      title: 'Seller Blogs',
      content: (
        <div>
          <div className="blog-post">
            <h3>5 Strategies to Optimize Your Product Listings for Better Conversion</h3>
            <div className="blog-meta">
              <span className="published-date">March 1, 2025</span>
              <span className="read-time">8 min read</span>
              <span className="category">Product Optimization</span>
            </div>
            <p>
              Creating compelling product listings isn't just about adding basic information—it's about crafting an experience that convinces customers to buy. This blog explores five proven strategies for optimizing your Dest India listings to maximize conversion rates.
            </p>
            <p>
              From leveraging high-quality images from multiple angles to crafting benefit-focused descriptions, we'll guide you through the elements that make listings stand out. Learn how to use competitive pricing strategies, optimize for search with relevant keywords, and leverage customer reviews to build trust.
            </p>
            <div className="read-more">
              <a href="#">Read the full article →</a>
            </div>
          </div><br/>

          <div className="blog-post">
            <h3>Understanding Dest India's Algorithm: How to Improve Your Product Visibility</h3>
            <div className="blog-meta">
              <span className="published-date">February 15, 2025</span>
              <span className="read-time">12 min read</span>
              <span className="category">SEO & Visibility</span>
            </div>
            <p>
              The Dest India search algorithm determines which products appear first when customers search for items. This in-depth guide explains the key factors that influence product ranking and provides actionable insights to improve your visibility.
            </p>
            <p>
              Discover how the algorithm weighs factors like sales performance, price competitiveness, product quality metrics, and customer satisfaction. We'll share practical tips for optimizing each aspect of your listing to align with the algorithm's preferences and help your products climb higher in search results.
            </p>
            <div className="read-more">
              <a href="#">Read the full article →</a>
            </div>
          </div><br/>

          <div className="blog-post">
            <h3>Seasonal Selling: Planning Your Inventory for India's Festival Season</h3>
            <div className="blog-meta">
              <span className="published-date">January 22, 2025</span>
              <span className="read-time">10 min read</span>
              <span className="category">Inventory Management</span>
            </div>
            <p>
              India's festival season presents enormous opportunities for e-commerce sellers, but it requires careful planning and preparation. This comprehensive guide helps you navigate the complexities of seasonal selling on Dest India.
            </p>
            <p>
              Learn how to forecast demand accurately using historical data and market trends, optimize your inventory to prevent stockouts without overstocking, create festival-specific bundles and offers, and plan your marketing strategy to capitalize on seasonal shopping behaviors. We also cover contingency planning for handling unexpected surges in demand.
            </p>
            <div className="read-more">
              <a href="#">Read the full article →</a>
            </div>
          </div><br/>

          <div className="blog-post">
            <h3>How to Effectively Handle Returns and Build Customer Trust</h3>
            <div className="blog-meta">
              <span className="published-date">January 10, 2025</span>
              <span className="read-time">7 min read</span>
              <span className="category">Customer Experience</span>
            </div>
            <p>
              Returns are an inevitable part of e-commerce, but they don't have to be a negative experience. This article explores how to transform returns from a liability into an opportunity to strengthen customer relationships and improve your products.
            </p>
            <p>
              We cover the psychology behind returns, how to create a hassle-free return policy that actually increases sales, the importance of analyzing return reasons to improve product quality, and communication strategies that turn dissatisfied customers into loyal ones. Learn from real seller examples who have mastered the art of return management.
            </p>
            <div className="read-more">
              <a href="#">Read the full article →</a>
            </div>
          </div>
        </div>
      )
    },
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

export default Learn;