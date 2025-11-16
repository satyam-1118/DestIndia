// PaymentDashboard.js
import React, { useState } from 'react';
import { ChevronDown, FileText, AlertCircle } from 'lucide-react';
import './PaymentDashboard.css';

// PaymentCard Component
const PaymentCard = ({ 
  title, 
  date, 
  prepaid, 
  cod, 
  total, 
  showReports = false,
  estimationNote = false 
}) => {
  const [isPrepaidExpanded, setIsPrepaidExpanded] = useState(false);
  const [isCodExpanded, setIsCodExpanded] = useState(false);

  return (
    <div className="payment-card">
      <div className="payment-card-header">
        <h3>{title}</h3>
        <span className="date-badge">{date}</span>
      </div>
      
      {estimationNote && (
        <p className="estimation-note">
          Estimated on the basis of HOTC Transactions. Actual payment will be made on the basis of Delivery/CIR
        </p>
      )}

      <div className="payment-details">
        <div className="payment-row">
          <div 
            className="payment-type-header"
            onClick={() => setIsPrepaidExpanded(!isPrepaidExpanded)}
          >
            <span>Prepaid</span>
            <ChevronDown className={`chevron ${isPrepaidExpanded ? 'expanded' : ''}`} />
          </div>
          <span className="amount">Rs. {prepaid.toFixed(2)}</span>
        </div>
        
        {isPrepaidExpanded && (
          <div className="payment-breakdown">
            {/* Add prepaid breakdown details here */}
          </div>
        )}
        
        <div className="payment-row">
          <div 
            className="payment-type-header"
            onClick={() => setIsCodExpanded(!isCodExpanded)}
          >
            <span>COD</span>
            <ChevronDown className={`chevron ${isCodExpanded ? 'expanded' : ''}`} />
          </div>
          <span className="amount">Rs. {cod.toFixed(2)}</span>
        </div>
        
        {isCodExpanded && (
          <div className="payment-breakdown">
            {/* Add COD breakdown details here */}
          </div>
        )}
        
        <div className="payment-row total">
          <span>Total</span>
          <span className="amount">Rs. {total.toFixed(2)}</span>
        </div>
      </div>

      {showReports && (
        <div className="reports-section">
          <a href="#" className="report-link">Complete Settlement Report</a>
          <a href="#" className="report-link">TCS Report</a>
          <a href="#" className="report-link">
            Commission Invoice
            <FileText className="pdf-icon" />
          </a>
          <a href="#" className="report-link">
            Other Fees & Penalties-2
            <FileText className="pdf-icon" />
          </a>
          <p className="disclaimer">
            <AlertCircle className="alert-icon" />
            Disclaimer: Missing Transactions between settlement and TCS Report might not be settled yet
          </p>
        </div>
      )}
    </div>
  );
};

// Sidebar Component
const Sidebar = ({ activeTab, setActiveTab }) => {
  const navItems = [
    { id: 'overview', label: 'Payment Overview' },
    { id: 'history', label: 'Payment History' },
    { id: 'charges', label: 'Other Charges' },
    { id: 'items', label: 'Payment By Order Item' },
    { id: 'gst', label: 'GST/TCS Report' }
  ];

  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <span>Payment Dashboard</span>
        <ChevronDown />
      </div>
      
      <nav className="sidebar-nav">
        {navItems.map(item => (
          <button 
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`nav-item ${activeTab === item.id ? 'active' : ''}`}
          >
            {item.label}
          </button>
        ))}
      </nav>
    </div>
  );
};

// Main PaymentDashboard Component
const PaymentDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');

  const nextPayment = {
    date: '21 Feb',
    prepaid: 23616.97,
    cod: 4058.25,
    total: 27675.22
  };

  const lastPayment = {
    date: '06 Feb',
    prepaid: 12789.75,
    cod: 0,
    total: 12789.75
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-layout">
        <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
        
        <main className="dashboard-main">
          <div className="page-header">
            <h1>Payment Overview</h1>
          </div>
          
          <div className="payment-cards-grid">
            <PaymentCard 
              title="Next Payment"
              date={nextPayment.date}
              prepaid={nextPayment.prepaid}
              cod={nextPayment.cod}
              total={nextPayment.total}
              estimationNote={true}
            />
            
            <PaymentCard 
              title="Last Payment"
              date={lastPayment.date}
              prepaid={lastPayment.prepaid}
              cod={lastPayment.cod}
              total={lastPayment.total}
              showReports={true}
            />
          </div>

          <div className="help-section">
            <button className="help-button">
              Click here for any query
            </button>
          </div>
        </main>
      </div>
    </div>
  );
};

export default PaymentDashboard;