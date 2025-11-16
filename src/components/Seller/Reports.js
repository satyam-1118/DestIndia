// ReportsPage.js
import React, { useState } from 'react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import Sidebar from './Common/Sidebar';
import './ReportsPage.css';

const ReportsPage = () => {
  // Sample data for charts
  const salesData = [
    { month: 'Jan', sales: 12500, orders: 150, profit: 3800 },
    { month: 'Feb', sales: 15000, orders: 180, profit: 4500 },
    { month: 'Mar', sales: 18000, orders: 220, profit: 5400 },
    { month: 'Apr', sales: 16000, orders: 190, profit: 4800 },
    { month: 'May', sales: 21000, orders: 250, profit: 6300 },
    { month: 'Jun', sales: 19500, orders: 230, profit: 5850 },
  ];

  const categoryData = [
    { name: 'Electronics', value: 45 },
    { name: 'Clothing', value: 25 },
    { name: 'Books', value: 15 },
    { name: 'Home', value: 10 },
    { name: 'Other', value: 5 },
  ];

  const topProducts = [
    { name: 'Gaming Laptop XPS 15', sales: 125, revenue: 162375 },
    { name: 'Wireless Gaming Mouse', sales: 89, revenue: 5251 },
    { name: 'Mechanical Keyboard', sales: 67, revenue: 8643 },
    { name: 'Gaming Monitor 27"', sales: 54, revenue: 32346 },
    { name: 'Gaming Headset Pro', sales: 45, revenue: 4455 },
  ];

  const [dateRange, setDateRange] = useState('month');

  return (
    <div className="layout">
      <div className="sidebar-container">
        <Sidebar />
      </div>
      <div className="main-content">
        <div className="reports-header">
          <h1>Reports & Analytics</h1>
          <div className="reports-controls">
            <select 
              className="date-range-select"
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value)}
            >
              <option value="today">Today</option>
              <option value="week">This Week</option>
              <option value="month">This Month</option>
              <option value="year">This Year</option>
            </select>
            <button className="icon-btn">Export Report</button>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="summary-grid">
          <div className="summary-card">
            <div className="summary-content">
              <h3>Total Sales</h3>
              <div className="summary-value">Rs.102,500</div>
              <div className="summary-trend positive">+15.2% vs last month</div>
            </div>
          </div>
          <div className="summary-card">
            <div className="summary-content">
              <h3>Total Orders</h3>
              <div className="summary-value">1,250</div>
              <div className="summary-trend positive">+8.4% vs last month</div>
            </div>
          </div>
          <div className="summary-card">
            <div className="summary-content">
              <h3>Average Order Value</h3>
              <div className="summary-value">Rs.82</div>
              <div className="summary-trend negative">-2.1% vs last month</div>
            </div>
          </div>
          <div className="summary-card">
            <div className="summary-content">
              <h3>Total Profit</h3>
              <div className="summary-value">Rs.30,750</div>
              <div className="summary-trend positive">+12.5% vs last month</div>
            </div>
          </div>
        </div>

        {/* Charts Section */}
        <div className="charts-grid">
          <div className="chart-card wide">
            <h3>Sales Overview</h3>
            <div className="chart-container">
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={salesData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Line type="monotone" dataKey="sales" stroke="#2563eb" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="chart-card">
            <h3>Orders by Category</h3>
            <div className="chart-container">
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={categoryData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="value" fill="#4f46e5" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="chart-card">
            <h3>Profit Trends</h3>
            <div className="chart-container">
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={salesData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Line type="monotone" dataKey="profit" stroke="#059669" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Top Products Table */}
        <div className="table-card">
          <h3>Top Performing Products</h3>
          <table className="reports-table">
            <thead>
              <tr>
                <th>Product Name</th>
                <th>Units Sold</th>
                <th>Revenue</th>
                <th>Trend</th>
              </tr>
            </thead>
            <tbody>
              {topProducts.map((product, index) => (
                <tr key={index}>
                  <td>{product.name}</td>
                  <td>{product.sales}</td>
                  <td>Rs.{product.revenue.toLocaleString()}</td>
                  <td>
                    <div className="trend-indicator positive">↑ 12%</div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ReportsPage;

