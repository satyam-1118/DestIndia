import React from 'react';

const HelpCenter = () => {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Help Center</h1>
      <p>If you need help, you can find answers to common issues in our knowledge base, or contact our support team for assistance.</p>
      
      <h2>Popular Topics</h2>
      <ul>
        <li>Order Tracking</li>
        <li>Account Management</li>
        <li>Payment Issues</li>
        <li>Product Returns</li>
      </ul>
      <p>If you're still having trouble, feel free to <a href="mailto:support@destindia.com">email us</a>.</p>
    </div>
  );
};

export default HelpCenter;