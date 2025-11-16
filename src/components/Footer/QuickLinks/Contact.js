import React from 'react';
import './Contact.css';

const Contact = () => {
  return (
    <div className="contact-page">
      <h1>Contact Us</h1>
      <p>
        Got a question? We'd love to hear from you! Here's how you can reach us:
      </p>
      <ul>
        <li>
          Email: <span className="highlight">support@destindia.com</span>
        </li>
        <li>
          Phone: <span className="highlight">+1 234 567 890</span>
        </li>
        <li>
          Address: <span className="highlight">123 Market Street, New Delhi, India</span>
        </li>
      </ul>
    </div>
  );
};

export default Contact;