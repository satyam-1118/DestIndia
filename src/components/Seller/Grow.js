import React, { useState } from 'react';
import { Award, BarChart2, BadgePercent, Package, Calendar, Headphones } from 'lucide-react';
import './SellerCatagories.css';

const Grow = () => {
  const [activeCatagory, setActiveCatagory] = useState('FAssured badge');

  const catagories = [
    { 
      id: 'DAssured badge',
      title: 'DAssured badge',
      icon: Award
    },
    { 
      id: 'Insights & Tools',
      title: 'Insights & Tools',
      icon: BarChart2
    },
    { 
      id: 'Flipkart Ads',
      title: 'Dest India Ads',
      icon: BadgePercent
    },
    { 
      id: 'Dest India Value Services',
      title: 'Dest India Value Services',
      icon: Package
    },
    { 
      id: 'Shopping Festivals',
      title: 'Shopping Festivals',
      icon: Calendar
    },
    { 
      id: 'Service Partners',
      title: 'Service Partners',
      icon: Headphones
    }
  ];

  const catagoryContent = {
    'FAssured badge': {
      title: 'Grow',
      content: (
        <div>
          <div>
            <h3>Boost Customer Trust with FAssured</h3>
            <p>
              The FAssured badge is a mark of quality and reliability that helps build customer confidence in your products. Products with this badge tend to receive more visibility and customer preference on the Dest India platform.
            </p>
          </div><br/>

          <div>
            <h3>Benefits of FAssured</h3>
            <ul>
              <li>
                <div>
                  <h4>Higher Visibility</h4>
                  <p>FAssured products are prominently displayed in search results, giving them a competitive edge.</p><br/>
                </div>
              </li>
              <li>
                <div>
                  <h4>Increased Trust</h4>
                  <p>The badge signals to customers that your products meet Dest India's rigorous quality standards.</p><br/>
                </div>
              </li>
              <li>
                <div>
                  <h4>Better Conversion Rates</h4>
                  <p>Products with the FAssured badge typically see higher conversion rates as customers prefer guaranteed quality.</p><br/>
                </div>
              </li>
              <li>
                <div>
                  <h4>Quality Assurance</h4>
                  <p>The badge represents a commitment to delivering high-quality products that meet or exceed customer expectations.</p>
                </div>
              </li>
            </ul>
          </div><br/>

          <div>
            <h3>How to Qualify</h3>
            <p>
              To qualify for the FAssured badge, sellers must maintain:
              <br/><br/>
              • Consistently high product quality<br/>
              • Excellent customer ratings and reviews<br/>
              • Low return rates<br/>
              • Reliable and timely delivery<br/>
              • Adherence to Dest India's quality guidelines
            </p>
          </div>
        </div>
      )
    },
    'Insights & Tools': {
      title: 'Insights & Tools',
      content: (
        <div className="content-section">
          <div className="catagory-card">
            <h3>Data-Driven Growth</h3>
            <p>
              Dest India offers a suite of powerful analytics tools designed to help you understand your business performance and make informed decisions. Access real-time data on sales, customer behavior, and market trends to optimize your strategy.
            </p><br/>

            <h3>Key Analytics Features</h3>
            <ul>
              <li>
                <div>
                  <h4>Performance Dashboard</h4>
                  <p>Get a comprehensive overview of your sales, revenue, and growth metrics at a glance.</p><br/>
                </div>
              </li>
              <li>
                <div>
                  <h4>Customer Insights</h4>
                  <p>Understand your customer demographics, browsing patterns, and purchasing behaviors.</p><br/>
                </div>
              </li>
              <li>
                <div>
                  <h4>Competitor Analysis</h4>
                  <p>Compare your performance against category benchmarks to identify areas for improvement.</p><br/>
                </div>
              </li>
              <li>
                <div>
                  <h4>Inventory Management</h4>
                  <p>Optimize your stock levels with predictive analytics and demand forecasting tools.</p>
                </div>
              </li>
            </ul><br/>

            <h3>Smart Seller Tools</h3>
            <p>
              Beyond analytics, Dest India provides tools to streamline operations and boost efficiency:
              <br/><br/>
              • Bulk listing tools for rapid catalog expansion<br/>
              • Automated pricing optimization<br/>
              • Return management system<br/>
              • Quality control tools<br/>
              • Promotion planning and scheduling
            </p>
          </div>
        </div>
      )
    },
    'Flipkart Ads': {
      title: 'Flipkart Ads',
      content: (
        <div>
          <div>
            <h3>Amplify Your Reach</h3>
            <p>
              Dest India's advertising platform offers powerful solutions to increase your product visibility, drive traffic to your listings, and boost sales. Our targeted ad formats ensure your products reach the right customers at the right time.
            </p>
          </div><br/>

          <div>
            <h3>Ad Types Available</h3>
            <ul>
              <li>
                <div>
                  <h4>Sponsored Products</h4>
                  <p>Promote individual products in search results and product pages based on relevant keywords.</p><br/>
                </div>
              </li>
              <li>
                <div>
                  <h4>Brand Spotlight</h4>
                  <p>Create immersive brand experiences with custom landing pages and premium placements.</p><br/>
                </div>
              </li>
              <li>
                <div>
                  <h4>Display Ads</h4>
                  <p>Capture customer attention with visually appealing banners across the Dest India platform.</p><br/>
                </div>
              </li>
              <li>
                <div>
                  <h4>Video Ads</h4>
                  <p>Engage customers with compelling video content that showcases your products in action.</p>
                </div>
              </li>
            </ul>
          </div><br/>

          <div>
            <h3>Campaign Management</h3>
            <p>
              Our easy-to-use dashboard allows you to:
              <br/><br/>
              • Set and adjust budgets<br/>
              • Target specific customer segments<br/>
              • Schedule campaigns for peak shopping periods<br/>
              • Monitor performance in real-time<br/>
              • Optimize campaigns based on data-driven insights
            </p>
          </div><br/>

          <div>
            <h3>Success Stories</h3>
            <p>
              Sellers who leverage Dest India Ads typically see a 30-40% increase in visibility and up to 25% higher conversion rates compared to organic listings alone.
            </p>
          </div>
        </div>
      )
    },
    'Flipkart Value Services': {
      title: 'Flipkart Value Services',
      content: (
        <div>
          <div>
            <h3>Enhanced Customer Experience</h3>
            <p>
              Dest India Value Services offer additional benefits that enhance the customer shopping experience while creating new revenue streams for sellers. These services add value to your product offerings and can significantly improve customer satisfaction.
            </p>
          </div><br/>

          <div>
            <h3>Available Value Services</h3>
            <ul>
              <li>
                <div>
                  <h4>Extended Warranty</h4>
                  <p>Offer customers additional protection beyond the standard manufacturer warranty, building trust and confidence in your products.</p><br/>
                </div>
              </li>
              <li>
                <div>
                  <h4>Product Insurance</h4>
                  <p>Provide coverage against accidental damage, theft, or other unforeseen circumstances, especially valuable for high-ticket items.</p><br/>
                </div>
              </li>
              <li>
                <div>
                  <h4>Installation Services</h4>
                  <p>Partner with Dest India to offer professional installation for appliances, electronics, and furniture, enhancing the post-purchase experience.</p><br/>
                </div>
              </li>
              <li>
                <div>
                  <h4>Buy Back Guarantee</h4>
                  <p>Increase customer confidence by offering a guaranteed buy-back option, particularly effective for technology products.</p>
                </div>
              </li>
            </ul>
          </div><br/>

          <div>
            <h3>Benefits for Sellers</h3>
            <p>
              • Additional revenue stream from service commissions<br/>
              • Higher customer satisfaction and loyalty<br/>
              • Reduced return rates<br/>
              • Competitive advantage over sellers not offering these services<br/>
              • Enhanced product value perception
            </p>
          </div>
        </div>
      )
    },
    'Shopping Festivals': {
      title: 'Shopping Festivals',
      content: (
        <div>
          <div>
            <h3>Peak Selling Opportunities</h3>
            <p>
              Dest India's shopping festivals are major calendar events that drive exceptional traffic and sales volumes. These events represent prime opportunities for sellers to maximize visibility, acquire new customers, and achieve record-breaking sales.
            </p>
          </div><br/>

          <div>
            <h3>Major Annual Events</h3>
            <ul>
              <li>
                <div>
                  <h4>Big Billion Days</h4>
                  <p>Our flagship sale event typically held before the festive season, drawing millions of shoppers looking for the best deals across all categories.</p><br/>
                </div>
              </li>
              <li>
                <div>
                  <h4>Republic Day Sale</h4>
                  <p>A patriotic-themed shopping event in January featuring special deals on made-in-India products.</p><br/>
                </div>
              </li>
              <li>
                <div>
                  <h4>Summer Sale</h4>
                  <p>A seasonal event focusing on summer essentials, travel accessories, and home cooling solutions.</p><br/>
                </div>
              </li>
              <li>
                <div>
                  <h4>End of Season Sale</h4>
                  <p>Biannual clearance events allowing sellers to rotate inventory while offering customers attractive discounts.</p>
                </div>
              </li>
            </ul>
          </div><br/>

          <div>
            <h3>Preparation Tips</h3>
            <p>
              • Stock up well in advance to avoid stockouts during peak demand<br/>
              • Plan competitive offers and discounts to stand out<br/>
              • Optimize product listings with festival-specific keywords<br/>
              • Consider sponsored placements for maximum visibility<br/>
              • Ensure efficient order processing to maintain positive reviews
            </p>
          </div><br/>

          <div>
            <h3>Seller Support</h3>
            <p>
              Dest India provides dedicated support to help sellers prepare for and maximize results during shopping festivals, including promotional planning assistance, inventory management guidance, and specialized customer service.
            </p>
          </div>
        </div>
      )
    },
    'Service Partners': {
      title: 'Service Partners',
      content: (
        <div>
          <div>
            <h3>Ecosystem Support</h3>
            <p>
              Dest India has developed a robust network of service partners to help sellers optimize their operations, overcome challenges, and scale their businesses efficiently. These partners provide specialized expertise across various aspects of e-commerce.
            </p>
          </div><br/>

          <div>
            <h3>Partner Categories</h3>
            <ul>
              <li>
                <div>
                  <h4>Photography Services</h4>
                  <p>Professional product photography partners who can help create high-quality images that improve listing quality and conversion rates.</p><br/>
                </div>
              </li>
              <li>
                <div>
                  <h4>Packaging Solutions</h4>
                  <p>Specialized packaging providers offering cost-effective, branded, and eco-friendly packaging options tailored to your product needs.</p><br/>
                </div>
              </li>
              <li>
                <div>
                  <h4>Catalog Management</h4>
                  <p>Expert service providers who can help create, optimize, and manage your product listings for maximum visibility and conversion.</p><br/>
                </div>
              </li>
              <li>
                <div>
                  <h4>Accounting & Taxation</h4>
                  <p>Financial experts specializing in e-commerce accounting, GST compliance, and tax optimization for online sellers.</p><br/>
                </div>
              </li>
              <li>
                <div>
                  <h4>Business Loans</h4>
                  <p>Financial partners offering seller-specific loan products to help with inventory purchase, business expansion, and working capital needs.</p>
                </div>
              </li>
            </ul>
          </div><br/>

          <div>
            <h3>Benefits of Partnership</h3>
            <p>
              • Pre-negotiated rates exclusive to Dest India sellers<br/>
              • Verified quality and reliability<br/>
              • Seamless integration with your Dest India selling process<br/>
              • Specialized e-commerce expertise<br/>
              • Scalable solutions that grow with your business
            </p>
          </div><br/>

          <div>
            <h3>How to Connect</h3>
            <p>
              Access the Service Partner directory through your seller dashboard to browse partners, view their offerings, and connect directly with them for customized solutions tailored to your specific business needs.
            </p>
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

export default Grow;