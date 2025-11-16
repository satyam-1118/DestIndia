import React, { useState, useEffect } from 'react';
import Sidebar from '../Common/Sidebar';
import './ProductListing.css';
import { useNavigate } from 'react-router-dom'; // Import if using React Router

const ProductListing = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate(); // Use this if you're using React Router
  
  // Sample fallback data in case API fails
  const sampleProducts = [
    { 
      id: 1, 
      name: 'Gaming Laptop XPS 15', 
      price: 1299, 
      category: 'Electronics', 
      stock: 15,
      status: 'active',
      sales: 124,
      dateAdded: '2024-02-20'
    },
    { 
      id: 2, 
      name: 'Wireless Gaming Mouse', 
      price: 59, 
      category: 'Electronics', 
      stock: 45,
      status: 'active',
      sales: 89,
      dateAdded: '2024-02-18'
    },
    { 
      id: 3, 
      name: 'Mechanical Keyboard', 
      price: 129, 
      category: 'Electronics', 
      stock: 0,
      status: 'out_of_stock',
      sales: 67,
      dateAdded: '2024-02-15'
    },
  ];

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      
      // Get auth token from localStorage
      const token = localStorage.getItem('token');
      console.log('Token from storage:', token ? 'Token exists' : 'No token found');
      
      if (!token) {
        console.error('No authentication token found');
        throw new Error('Authentication required. Please log in.');
        // Redirect to login page if using React Router
        navigate('/SellerLogin');
        return;
      }
      
      // Base URL from your login form
      const BASE_URL = "https://e-commerce-node-js-apis.onrender.com";
      
      // Try a different endpoint path - the path might be different than what you initially tried
      // Let's try /vendor/products instead of /vendor/product/all
      const productsUrl = `${BASE_URL}/vendor/product/all`;
      console.log('Attempting to fetch products from:', productsUrl);
      
      const response = await fetch(productsUrl, {
        method: 'GET',
        headers: {
          'Accept': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        credentials: 'include'
      });
      
      if (!response.ok) {
        // Handle authentication errors
        if (response.status === 401) {
          console.error('Authentication token expired or invalid');
          localStorage.removeItem('authToken'); // Clear invalid token
          // Redirect to login page if using React Router
          // navigate('/login');
          throw new Error('Your session has expired. Please log in again.');
        } else if (response.status === 403) {
          throw new Error('You do not have permission to access this resource.');
        } else if (response.status === 404) {
          console.error('API endpoint not found:', productsUrl);
          
          // Let's try an alternative endpoint as a fallback
          console.log('Trying alternative endpoint...');
          const altUrl = `${BASE_URL}/api/vendor/products`;
          console.log('Attempting to fetch from alternative URL:', altUrl);
          
          const altResponse = await fetch(altUrl, {
            method: 'GET',
            headers: {
              'Accept': 'application/json',
              'Authorization': `Bearer ${token}`
            },
            credentials: 'include'
          });
          
          if (!altResponse.ok) {
            throw new Error('API endpoint not found. Please check with your backend team for the correct product API URL.')
          }
          
          const altData = await altResponse.json();
          if (Array.isArray(altData)) {
            setProducts(altData);
            return; // Exit early if successful
          } else if (altData && Array.isArray(altData.products)) {
            setProducts(altData.products);
            return; // Exit early if successful
          } else {
            throw new Error('API endpoint not found. Please check server configuration.');
          }
        } else {
          throw new Error(`API request failed with status ${response.status}`);
        }
      }
      
      // Check if response is JSON before parsing
      const contentType = response.headers.get('content-type');
      if (!contentType || !contentType.includes('application/json')) {
        throw new Error('Received non-JSON response from server');
      }
      
      const data = await response.json();
      
      if (Array.isArray(data)) {
        setProducts(data);
      } else if (data && Array.isArray(data.products)) {
        // Handle case where API returns an object with a products array
        setProducts(data.products);
      } else {
        console.error('Unexpected API response format:', data);
        throw new Error('Received invalid data format from API');
      }
      
      setError(null);
    } catch (err) {
      console.error('Error fetching products:', err);
      setError(`Failed to load products: ${err.message}`);
      
      // Fallback to sample data in case of error
      setProducts(sampleProducts);
    } finally {
      setLoading(false);
    }
  };

  // Filter products based on search term
  const filteredProducts = products.filter(product => 
    product.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.category?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Handle search input change
  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
  };

  // Retry API fetch
  const handleRetry = () => {
    fetchProducts();
  };

  // Handle logout (add this function)
  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    // Redirect to login page if using React Router
    navigate('/SellerLogin');
  };

  return (
    <div className="layout">
      <div className="sidebar-container">
        <Sidebar />
      </div>
      <div className="main-content">
        <div className="header-row">
          <h1>Listed Products</h1>
          <button 
            className="logout-btn"
            onClick={handleLogout}
          >
            Logout
          </button>
        </div>
        
        <div className="search-row">
          <input 
            type="text" 
            placeholder="Search products..." 
            className="search-input"
            value={searchTerm}
            onChange={handleSearchChange}
          />
          <div className="view-controls">
            <button className="icon-btn filter-btn">Filter</button>
            {error && (
              <button 
                className="icon-btn retry-btn"
                onClick={handleRetry}
              >
                Retry
              </button>
            )}
          </div>
        </div>

        {loading ? (
          <div className="loading-indicator">Loading products...</div>
        ) : error ? (
          <div className="error-container">
            <div className="error-message">{error}</div>
            <p className="error-fallback">Showing sample data instead.</p>
          </div>
        ) : (
          <div className="product-grid">
            {filteredProducts.length > 0 ? (
              filteredProducts.map(product => (
                <div key={product.id || Math.random().toString(36).substr(2, 9)} className="product-card">
                  <img 
                    src={product.imageUrl || "https://via.placeholder.com/150"} 
                    alt={product.name || "Product"} 
                    className="product-img" 
                    onError={(e) => {
                      e.target.src = "https://via.placeholder.com/150";
                    }}
                  />
                  <div className="card-body">
                    <div className="product-header">
                      <h3>{product.name || "Unnamed Product"}</h3>
                      <span className={`status-badge ${product.status || "unknown"}`}>
                        {product.status === 'active' ? 'Active' : 
                         product.status === 'out_of_stock' ? 'Out of Stock' : 
                         product.stock > 0 ? 'Active' : 'Status Unknown'}
                      </span>
                    </div>
                    <p className="category">{product.category || "Uncategorized"}</p>
                    <div className="price-info">
                      <span className="price">${product.price || 0}</span>
                      <span className="stock">Stock: {product.stock !== undefined ? product.stock : "N/A"}</span>
                    </div>
                    <div className="product-meta">
                      <span>Sales: {product.sales || 0}</span>
                      <span>Added: {product.dateAdded || "Unknown"}</span>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="no-results">No products found matching your search.</div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductListing;