// FinancePage.js
import React, { useState } from 'react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import Sidebar from './Common/Sidebar';
import './FinancePage.css';

const FinancePage = () => {
  const [dateRange, setDateRange] = useState('month');
  
  // Sample data for financial metrics
  const revenueData = [
    { date: '2024-02-18', revenue: 2500, expenses: 800, profit: 1700 },
    { date: '2024-02-19', revenue: 3200, expenses: 1200, profit: 2000 },
    { date: '2024-02-20', revenue: 2800, expenses: 900, profit: 1900 },
    { date: '2024-02-21', revenue: 3500, expenses: 1100, profit: 2400 },
    { date: '2024-02-22', revenue: 4000, expenses: 1300, profit: 2700 },
    { date: '2024-02-23', revenue: 3800, expenses: 1250, profit: 2550 },
  ];

  const transactions = [
    { 
      id: 'TRX001',
      date: '2024-02-23',
      type: 'sale',
      description: 'Order #1234',
      amount: 299.99,
      status: 'completed'
    },
    { 
      id: 'TRX002',
      date: '2024-02-23',
      type: 'refund',
      description: 'Refund for Order #1230',
      amount: -129.99,
      status: 'completed'
    },
    { 
      id: 'TRX003',
      date: '2024-02-22',
      type: 'withdrawal',
      description: 'Weekly Payout',
      amount: -1500.00,
      status: 'pending'
    },
    { 
      id: 'TRX004',
      date: '2024-02-22',
      type: 'sale',
      description: 'Order #1235',
      amount: 459.99,
      status: 'completed'
    },
  ];

  const paymentMethods = [
    { method: 'Credit Card', percentage: 65 },
    { method: 'PayPal', percentage: 20 },
    { method: 'Bank Transfer', percentage: 10 },
    { method: 'Other', percentage: 5 },
  ];

  return (
    <div className="layout">
      <div className="sidebar-container">
        <Sidebar />
      </div>
      <div className="main-content">
        <div className="finance-header">
          <h1>Finance Overview</h1>
          <div className="finance-controls">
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
            <button className="icon-btn">Download Statement</button>
          </div>
        </div>

        {/* Financial Summary Cards */}
        <div className="summary-grid">
          <div className="finance-card">
            <h3>Total Revenue</h3>
            <div className="amount positive">Rs.19,800</div>
            <div className="trend positive">↑ 12.5% vs last month</div>
          </div>
          <div className="finance-card">
            <h3>Total Expenses</h3>
            <div className="amount negative">Rs.6,550</div>
            <div className="trend negative">↑ 5.2% vs last month</div>
          </div>
          <div className="finance-card">
            <h3>Net Profit</h3>
            <div className="amount positive">Rs.13,250</div>
            <div className="trend positive">↑ 15.8% vs last month</div>
          </div>
          <div className="finance-card">
            <h3>Pending Payouts</h3>
            <div className="amount neutral">Rs.2,450</div>
            <div className="status">Next payout in 2 days</div>
          </div>
        </div>

        {/* Charts Section */}
        <div className="charts-grid">
          <div className="chart-card wide">
            <h3>Revenue vs Expenses</h3>
            <div className="chart-container">
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={revenueData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis />
                  <Tooltip />
                  <Line type="monotone" dataKey="revenue" stroke="#2563eb" name="Revenue" />
                  <Line type="monotone" dataKey="expenses" stroke="#dc2626" name="Expenses" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="chart-card">
            <h3>Payment Methods</h3>
            <div className="chart-container">
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={paymentMethods}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="method" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="percentage" fill="#4f46e5" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="chart-card">
            <h3>Profit Margin</h3>
            <div className="chart-container">
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={revenueData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis />
                  <Tooltip />
                  <Line type="monotone" dataKey="profit" stroke="#059669" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Recent Transactions */}
        <div className="transactions-section">
          <div className="section-header">
            <h3>Recent Transactions</h3>
            <button className="link-btn">View All</button>
          </div>
          <div className="transactions-table">
            <table>
              <thead>
                <tr>
                  <th>Transaction ID</th>
                  <th>Date</th>
                  <th>Description</th>
                  <th>Type</th>
                  <th>Amount</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {transactions.map((transaction) => (
                  <tr key={transaction.id}>
                    <td>{transaction.id}</td>
                    <td>{transaction.date}</td>
                    <td>{transaction.description}</td>
                    <td>
                      <span className={`transaction-type ${transaction.type}`}>
                        {transaction.type}
                      </span>
                    </td>
                    <td className={transaction.amount < 0 ? 'negative' : 'positive'}>
                      Rs.{Math.abs(transaction.amount).toFixed(2)}
                    </td>
                    <td>
                      <span className={`status-badge ${transaction.status}`}>
                        {transaction.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FinancePage;