import React, { useState } from 'react';
import {    HandCoins,  Calculator, DollarSign } from 'lucide-react';
import './SellerCatagories.css';

const Fees = () => {
  const [activeCatagory, setActiveCatagory] = useState('Payment Cycle');

  const catagories = [
    { 
      id: 'Payment Cycle',
      title: 'Payment Cycle',
      icon: DollarSign
    },
    { 
      id: 'Fee Type',
      title: 'Fee Type',
      icon: HandCoins
    },
    { 
      id: 'Calculate Gross Margin',
      title: 'Calculate Gross Margin',
      icon: Calculator
    }
    
  ];

  const catagoryContent = {
    'Payment Cycle': {
      title: 'Fees and Commission',
      content: (
        <div>
          <div>
            <h3>Payment Cycle</h3>
            <p>
            As a Dest India seller, we prioritise prompt payments. Your payments are released after your product is dispatched, ensuring a fast turnaround time.<br/>

Our payment cycle initiates when your product is picked up, and you can expect to receive your payment in as fast as 7* days. Payments are securely transferred directly to your registered bank account, with Dest India fees deducted accordingly.<br/>

* Payment schedules are seller tier dependent. Payments are released at the earliest date from the date of dispatch. Login to your Dest India seller account to know your payment schedules.
            </p>
          </div><br/>

          <div>
            <h3>Fulfilment Type</h3>
            <ul>
              <li>
                <div>
                 
                  <p>The fees charged by Dest India are indeed dependent upon the type of fulfilment option you choose. The fulfilment options include:</p><br/>
                </div>
              </li>
              <li>
                <div>
                  <h4>Fulfilment by DEST INDIA </h4>
                  <p>where DEST INDIA takes care of packaging, shipping, and delivery.</p><br/>
                </div>
              </li>
              <li>
                <div>
                  <h4>Non Fulfilment by DEST INDIA</h4>
                  <p>where you handle packaging and shipping

The fees associated with each option may vary to accommodate the different services provided. It is important to review and understand the fee structure for your chosen fulfilment option to effectively manage your costs and maximise your profitability as a seller on DEST INDIA.</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      )
    },
    'Fee Type': {
      title: 'Fee Type',
      content: (
        <div className="content-section">
          <div className="catagory-card">
            <h3>Popular Catagories</h3>

                         <p>The DEST INDIA rate card aims to make doing business with DEST INDIA cost-effective for you while simultaneously boosting your business. It is designed to be straightforward, easy to understand, and highly competitive. At DEST INDIA, the fees charged vary based on the category of products you sell, the shipping method you choose, and the selling price of your products. To access the rate card, create your seller account to view it on the seller dashboard. There are two types of fees applicable:</p><br/>

                         <h3>Fixed Fee (Platform Opportunity)</h3>
            <p>
            The fixed fee, also known as the closing fee, is determined by your seller tier within the dest india tiering program and the type of fulfillment you choose as shown in the table below.These fees help support various aspects of the platform, including product innovations and overall improvements, thereby creating additional growth opportunities for sellers. By implementing a tiered structure for fixed fees, dest India aims to continuously enhance its services and provide a better ecosystem for sellers to thrive and expand their businesses.
            </p><br/>
            <h3>  Commission Fee (Category)</h3>
            <p>The commission fee is a percentage-based charge applied to the final selling price of your product on Dest India. This fee varies depending on the category your product belongs to. We've made commission fees consistent for both Fulfillment by Dest India and Non-Fulfillment by Dest India orders, streamlining the process for sellers.

To obtain the accurate commission fee applicable to your product, we recommend logging into your Dest India seller account. By accessing your account, you can stay updated on the specific commission rates that apply to your products, as certain categories may have different commission rates not covered in the general information.

</p>
            
          </div>
        </div>
      )
    },
    'Calculate Gross Margin': {
      title: 'How to calculate your gross margin?',
      content: (
        <div>
          
           <p>
The seller dashboard provides comprehensive information about the various fee types applicable to each sale, allowing you to understand the details thoroughly.

To calculate your gross margin for each sale, you can follow these indicative steps:</p>

<h2>Let’s understand with an example</h2>
<p>You are a Gold Tier seller and have chosen Fulfillment by Dest India as your preferred fulfillment choice. You are selling a sari on dest india at ₹450 (selling price).</p><br/>
           
<div className="number-circle">1</div><br/>
                <div>
                  <h4>
                  Calculate Shipping Fees</h4>
                  <p>Geography: If you are selling the product from Ludhiana to a customer in Bengaluru, the national shipping cost will be applicable.
Weight: The weight of the final packed product to be measured and relevant prices to be applied.
If the weight of the packed product is 400 grams, the shipping cost is ₹16.</p>
                </div><br/>

                <div className="number-circle">2</div><br/>
                <div>
                  <h4>
                  Calculate Commission Fees</h4>
                  <p>Apply the percentage relevant to the product. Given that the selling price here is ₹450, a 4.5% commission fee will be applicable.
                  4.5% x ₹450 = ₹20.25</p>
                </div><br/>

                <div className="number-circle">3</div><br/>
                <div>
                  <h4>Calculate Fixed fees</h4>
                  <p>Since the seller here is a Gold Tier seller using FBF, the fixed fee will be ₹57.</p>
                </div><br/>

                <div className="number-circle">4</div><br/>
                <div>
                  <h4>Total Flipkart fees</h4>
                  <p>₹16 + ₹20.25 + ₹57 = ₹93.25</p>
                </div><br/>

                <div className="number-circle">5</div><br/>
                <div>
                  <h4>
                  Calculate gross margin</h4>
                  <p>Selling price = ₹450<br/>
Flipkart Fees = ₹93.25<br/>
Gross Margin = ₹450 - ₹93.25 = ₹356.75</p>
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

export default Fees;