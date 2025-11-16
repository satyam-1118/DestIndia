import React, { useState } from 'react';
import { Clock, Calculator, TrendingUp } from 'lucide-react';
import './FeesSellerCategories.css';

const FeesSellerCategories = () => {
  const [activeCategory, setActiveCategory] = useState('payment-cycle');

  const categories = [
    {
      id: 'payment-cycle',
      title: 'Payment Cycle',
      icon: Clock
    },
    {
      id: 'fee-type',
      title: 'Fee Type',
      icon: Calculator
    },
    {
      id: 'calculate-margin',
      title: 'Calculate Gross Margin',
      icon: TrendingUp
    }
  ];

  const categoryContent = {
    'payment-cycle': {
      title: 'Payment Cycle',
      content: (
        <div className="space-y-8">s
          <div className="text-gray-700">
            <p className="text-lg leading-relaxed">
              Understand our payment cycles and when you will receive your payments for your sales.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <h3 className="text-xl font-semibold text-gray-800 mb-4">Regular Payment Cycle</h3>
              <ul className="space-y-4">
                <li className="flex items-start">
                  <div className="w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center mr-4 mt-1 flex-shrink-0">
                    1
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-800 mb-1">7-day Cycle</h4>
                    <p className="text-gray-600">Standard payment processing time</p>
                  </div>
                </li>
                <li className="flex items-start">
                  <div className="w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center mr-4 mt-1 flex-shrink-0">
                    2
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-800 mb-1">Direct Bank Transfer</h4>
                    <p className="text-gray-600">Automatic deposit to registered account</p>
                  </div>
                </li>
              </ul>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <h3 className="text-xl font-semibold text-gray-800 mb-4">Express Payment Cycle</h3>
              <ul className="space-y-4">
                <li className="flex items-start">
                  <div className="w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center mr-4 mt-1 flex-shrink-0">
                    1
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-800 mb-1">3-day Cycle</h4>
                    <p className="text-gray-600">Faster processing for eligible sellers</p>
                  </div>
                </li>
                <li className="flex items-start">
                  <div className="w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center mr-4 mt-1 flex-shrink-0">
                    2
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-800 mb-1">Priority Processing</h4>
                    <p className="text-gray-600">Premium feature for high-performance sellers</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      )
    },
    'fee-type': {
      title: 'Fee Type',
      content: (
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
            <h3 className="font-semibold text-lg mb-4">Commission Structure</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-gray-50 p-6 rounded-xl">
                <h4 className="font-medium text-lg mb-3">Category-based Fees</h4>
                <ul className="space-y-3">
                  <li className="fee-item">
                    <span className="text-gray-600">Electronics</span>
                    <span className="font-medium">3-8%</span>
                  </li>
                  <li className="fee-item">
                    <span className="text-gray-600">Fashion</span>
                    <span className="font-medium">10-15%</span>
                  </li>
                  <li className="fee-item">
                    <span className="text-gray-600">Home & Kitchen</span>
                    <span className="font-medium">8-12%</span>
                  </li>
                </ul>
              </div>

              <div className="bg-gray-50 p-6 rounded-xl">
                <h4 className="font-medium text-lg mb-3">Additional Fees</h4>
                <ul className="space-y-3">
                  <li className="fee-item">
                    <span className="text-gray-600">Fixed Fee</span>
                    <span className="font-medium">₹10/order</span>
                  </li>
                  <li className="fee-item">
                    <span className="text-gray-600">Shipping Fee</span>
                    <span className="font-medium">Weight-based</span>
                  </li>
                  <li className="fee-item">
                    <span className="text-gray-600">Collection Fee</span>
                    <span className="font-medium">2%</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      )
    },
    'calculate-margin': {
      title: 'Calculate Gross Margin',
      content: (
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
            <h3 className="font-semibold text-lg mb-4">Margin Calculator</h3>
            <div className="grid grid-cols-1 gap-6">
              <div className="bg-gray-50 p-6 rounded-xl">
                <form className="space-y-4">
                  <div className="form-group">
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Selling Price (₹)
                    </label>
                    <input
                      type="number"
                      className="form-input"
                      placeholder="Enter selling price"
                    />
                  </div>
                  <div className="form-group">
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Product Category
                    </label>
                    <select className="form-select">
                      <option>Electronics</option>
                      <option>Fashion</option>
                      <option>Home & Kitchen</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Product Cost (₹)
                    </label>
                    <input
                      type="number"
                      className="form-input"
                      placeholder="Enter product cost"
                    />
                  </div>
                  <button
                    type="submit"
                    className="calculate-btn"
                  >
                    Calculate Margin
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      )
    }
  };

  return (
    <div className="fees-seller-categories">
      <div className="container">
        <div className="content-grid">
          {/* Sidebar Navigation */}
          <div className="sidebar">
            <nav className="nav-menu">
              {categories.map((category) => {
                const Icon = category.icon;
                return (
                  <button
                    key={category.id}
                    onClick={() => setActiveCategory(category.id)}
                    className={`nav-item ${activeCategory === category.id ? 'active' : ''}`}
                  >
                    <Icon className="nav-icon" />
                    {category.title}
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Content Area */}
          <div className="main-content">
            <div className="content-box">
              <h2 className="content-title">
                {categoryContent[activeCategory].title}
              </h2>
              {categoryContent[activeCategory].content}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FeesSellerCategories;