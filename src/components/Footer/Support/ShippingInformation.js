import React from 'react';

const ShippingInformation = () => {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Shipping Information</h1>
      <p>We offer standard and expedited shipping options to meet your needs.</p>

      <h2>Shipping Methods</h2>
      <ul>
        <li>Standard Shipping: 5-7 business days</li>
        <li>Expedited Shipping: 2-3 business days</li>
        <li>Overnight Shipping: 1 business day</li>
      </ul>

      <h2>Shipping Costs</h2>
      <p>Shipping costs are calculated based on the delivery location and selected shipping method. You can view shipping fees during checkout.</p>

      <h2>International Shipping</h2>
      <p>We currently offer international shipping to select countries. Please check the availability during checkout.</p>
    </div>
  );
};

export default ShippingInformation;