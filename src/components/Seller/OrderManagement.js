import React, { useState, useEffect } from 'react';
import { Search, Package, Truck, Upload, Box, FileText, RefreshCcw, FileSpreadsheet } from 'lucide-react';
import './OrderManagement.css';

const OrderManagement = () => {
  const [searchType, setSearchType] = useState('Order ID');
  const [searchQuery, setSearchQuery] = useState('');
  const [vendorName, setVendorName] = useState('');
  const [openDropdownId, setOpenDropdownId] = useState(null);
  const [hoveredCardId, setHoveredCardId] = useState(null);

  const searchOptions = ['Order ID', 'Customer Name', 'Product ID', 'Date Range'];

  // Handle click outside to close dropdown
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (!event.target.closest('.order-card')) {
        setOpenDropdownId(null);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const OrderCard = ({ title, icon: Icon, count, options, id }) => {
    const handleCardClick = (e) => {
      e.stopPropagation();
      setOpenDropdownId(openDropdownId === id ? null : id);
    };

    const handleOptionClick = (option) => {
      console.log(`Selected ${option} from ${title}`);
      setOpenDropdownId(null);
    };

    const handleMouseEnter = () => {
      setHoveredCardId(id);
    };

    const handleMouseLeave = () => {
      setHoveredCardId(null);
    };
    
    return (
      <div 
        className="order-card"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        <div className="card-header" onClick={handleCardClick}>
          <div className="card-title">
            <Icon className="card-icon" size={24} />
            <span>{title}</span>
          </div>
          <div className="count-badge">
            {count}
          </div>
        </div>
        
        {(openDropdownId === id || hoveredCardId === id) && options && (
          <div className="dropdown-menu">
            {options.map((option, index) => (
              <div 
                key={index}
                className="dropdown-item"
                onClick={() => handleOptionClick(option)}
              >
                {option}
              </div>
            ))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="order-management">
      <div className="search-section">
        <div className="search-row">
          <select 
            className="search-select"
            value={searchType}
            onChange={(e) => setSearchType(e.target.value)}
          >
            {searchOptions.map((option) => (
              <option key={option} value={option}>{option}</option>
            ))}
          </select>
          <input
            type="text"
            placeholder="Search..."
            className="search-input"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <button className="search-button">
            Search
          </button>
          <button className="recent-button">
            Recent Transactions
          </button>
        </div>
        
        <input
          type="text"
          placeholder="Enter Vendor Name"
          className="vendor-input"
          value={vendorName}
          onChange={(e) => setVendorName(e.target.value)}
        />
      </div>

      <div className="cards-grid">
        <OrderCard 
          id="pick"
          title="Pick" 
          icon={Box} 
          count={9}
          options={['Pending Orders', 'Ready for Pickup', 'In Progress']}
        />
        <OrderCard 
          id="pack"
          title="Pack" 
          icon={Package} 
          count={0}
          options={['New Orders', 'Packaging Complete', 'Quality Check']}
        />
        <OrderCard 
          id="courier-outbound"
          title="Courier Outbound" 
          icon={Truck} 
          count={0}
          options={['Awaiting Pickup', 'In Transit', 'Delivered']}
        />
        <OrderCard 
          id="courier-inbound"
          title="Courier Inbound" 
          icon={Truck} 
          count={0}
          options={['Scheduled Pickups', 'In Transit', 'Received']}
        />
        <OrderCard 
          id="customer-collection"
          title="Customer Collection" 
          icon={Package} 
          count={9}
          options={['Ready for Collection', 'Collected', 'Delayed']}
        />
        <OrderCard 
          id="manage-uncollected"
          title="Manage Uncollected" 
          icon={Box} 
          count={0}
          options={['Pending Review', 'Contact Customer', 'Return to Stock']}
        />
        <OrderCard 
          id="document-upload"
          title="Document Upload/Download" 
          icon={Upload} 
          count={0}
          options={['Upload Documents', 'Recent Downloads', 'Archive']}
        />
        <OrderCard 
          id="manage-delivery"
          title="Manage Delivery" 
          icon={Truck} 
          count={0}
          options={['Schedule Delivery', 'Track Orders', 'Delivery Issues']}
        />
        <OrderCard 
          id="reverse-ship"
          title="Manage Reverse S-Ship" 
          icon={RefreshCcw} 
          count={9}
          options={['New Returns', 'Processing', 'Completed Returns']}
        />
        <OrderCard 
          id="ticket-management"
          title="Ticket Management" 
          icon={FileText} 
          count={0}
          options={['Open Tickets', 'Resolved Tickets', 'Escalated']}
        />
        <OrderCard 
          id="oms-status"
          title="OMS Bulk Status" 
          icon={FileSpreadsheet} 
          count={0}
          options={['Upload Bulk', 'Download Report', 'Status Overview']}
        />
        <OrderCard 
          id="returns-management"
          title="Returns Management" 
          icon={RefreshCcw} 
          count={0}
          options={['Initiate Return', 'Process Return', 'Return History']}
        />
      </div>

      <div className="eway-section">
        <OrderCard 
          id="eway-bill"
          title="E-WAY BILL" 
          icon={FileText} 
          count={0}
          options={['Generate Bill', 'View History', 'Download Bills']}
        />
      </div>
    </div>
  );
};

export default OrderManagement;