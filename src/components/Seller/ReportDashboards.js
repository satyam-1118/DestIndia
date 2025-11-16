import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import './ReportDashboards.css';

const ReportDashboards = () => {
  const [expandedSections, setExpandedSections] = useState({
    dashboard: true,
    reports: true
  });

  const toggleSection = (section) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  const DashboardCard = ({ title, children, isExpanded, onToggle }) => (
    <div className="w-full bg-white rounded-lg shadow-md mb-4">
      <div 
        className="flex justify-between items-center p-4 cursor-pointer hover:bg-gray-50"
        onClick={onToggle}
      >
        <h2 className="text-xl font-semibold">{title}</h2>
        {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
      </div>
      {isExpanded && (
        <div className="p-4 border-t">
          {children}
        </div>
      )}
    </div>
  );

  const MetricRow = ({ label, value }) => (
    <div className="flex justify-between items-center py-2 border-b last:border-b-0">
      <span className="text-gray-600">{label}</span>
      <span className="font-medium">{value}</span>
    </div>
  );

  const ReportLink = ({ text }) => (
    <div className="py-2 px-4 hover:bg-gray-50 cursor-pointer rounded">
      <span className="text-blue-600">{text}</span>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <div className="mb-6">
          <span className="text-lg text-gray-700">☘ Reports and Dashboards</span>
        </div>
        
        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Left Panel - Dashboard */}
          <div>
            <DashboardCard 
              title="Dashboard" 
              isExpanded={expandedSections.dashboard}
              onToggle={() => toggleSection('dashboard')}
            >
              {/* Sections */}
              <div className="space-y-6">
                {/* Slave Onboarding Section */}
                <div>
                  <h3 className="text-lg font-medium mb-3">Slave Onboarding</h3>
                  <div className="space-y-2">
                    <MetricRow label="Total Number of Slave" value="1" />
                    <MetricRow label="Total Number of Listed Slave" value="1" />
                    <MetricRow label="Total Number of Delisted Slave" value="0" />
                  </div>
                </div>

                {/* Listed Products Section */}
                <div>
                  <h3 className="text-lg font-medium mb-3">Listed Products</h3>
                  <div className="space-y-2">
                    <MetricRow label="Total Number of Product Listed" value="770" />
                    <MetricRow label="Total Number of Products Delisted" value="0" />
                  </div>
                </div>

                {/* Non-Listed Products Section */}
                <div>
                  <h3 className="text-lg font-medium mb-3">Non-Listed Products</h3>
                  <div className="space-y-2">
                    <MetricRow label="Total Number of Products Listed" value="770" />
                    <MetricRow label="Total Number of Products saved as Draft" value="0" />
                    <MetricRow label="Total Number of Products Rejected" value="0" />
                    <MetricRow label="Total Number of Products Sent for approval" value="0" />
                  </div>
                </div>

                {/* CNC & RNC Orders Section */}
                <div>
                  <h3 className="text-lg font-medium mb-3">CNC & RNC Orders</h3>
                  <div className="space-y-2">
                    <MetricRow label="CNC & RNC Un-collected orders (Cancelled & expired)" value="0" />
                    <MetricRow label="CNC & RNC completed orders and collection processing time" value="0" />
                  </div>
                </div>

                {/* Others Section */}
                <div>
                  <h3 className="text-lg font-medium mb-3">Others</h3>
                  <div className="space-y-2">
                    <MetricRow label="Completed Orders & Delivery status report" value="417" />
                    <MetricRow label="Return QC Fail - Customer Reason" value="1" />
                    <MetricRow label="Packaging Material Consumption" value="445" />
                  </div>
                </div>

                {/* Seller Help Desk Module */}
                <div>
                  <h3 className="text-lg font-medium mb-3">Seller Help Desk Module</h3>
                  <div className="space-y-2">
                    <MetricRow label="SHD Seller Settlement Report" value="7027466" />
                  </div>
                </div>
              </div>
            </DashboardCard>
          </div>

          {/* Right Panel - Reports */}
          <div>
            <DashboardCard 
              title="Reports" 
              isExpanded={expandedSections.reports}
              onToggle={() => toggleSection('reports')}
            >
              <div className="space-y-6">
                {/* Onboarding Reports */}
                <div>
                  <h3 className="text-lg font-medium mb-3">Onboarding Reports</h3>
                  <div className="space-y-1">
                    <ReportLink text="Slave Onboarding Statistics" />
                  </div>
                </div>

                {/* Listing Reports */}
                <div>
                  <h3 className="text-lg font-medium mb-3">Listing Reports</h3>
                  <div className="space-y-1">
                    <ReportLink text="Items Listed" />
                    <ReportLink text="Price Reports" />
                    <ReportLink text="Listed Products" />
                    <ReportLink text="Non-Listed Products" />
                    <ReportLink text="Download Last 15 Days Price & Inventory History" />
                    <ReportLink text="Inventory Reports" />
                    <ReportLink text="ATS Inventory Reports" />
                    <ReportLink text="Product Width Report" />
                  </div>
                </div>

                {/* Order Management */}
                <div>
                  <h3 className="text-lg font-medium mb-3">Order Management</h3>
                  <div className="space-y-1">
                    <ReportLink text="Orders Open By Status" />
                    <ReportLink text="GST Invoicing transactions" />
                    <ReportLink text="Sales Report" />
                    <ReportLink text="Order Outside of the TAT" />
                    <ReportLink text="Reimbursement Report" />
                    <ReportLink text="Seller Reimbursement Report" />
                    <ReportLink text="Seller Performance Order Wise Report" />
                    <ReportLink text="Seller Performance Status Wise Report" />
                    <ReportLink text="Tickets by reason code" />
                    <ReportLink text="Reports by Customer Id, Email Id and Mobile No." />
                    <ReportLink text="Manifest Report" />
                    <ReportLink text="Promotion Report" />
                  </div>
                </div>

                {/* Finance Module */}
                <div>
                  <h3 className="text-lg font-medium mb-3">Finance Module</h3>
                  <div className="space-y-1">
                    <ReportLink text="Commission Reconciliation Report" />
                    <ReportLink text="Seller Pay Out Calendar" />
                  </div>
                </div>
              </div>
            </DashboardCard>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-8 py-4 text-center text-sm text-gray-500">
          © Copyright 2023-2026 Tata UniStore All rights reserved. Terms of Use - Privacy Policy - Contact Us
        </div>
      </div>
    </div>
  );
};

export default ReportDashboards;