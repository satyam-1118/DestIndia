import React, { useState } from 'react';
import './CategorySearchPage.css';

const CategorySearchPage = () => {
  // State for two dropdown selections
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedSubCategory, setSelectedSubCategory] = useState('');
  const [searchInput, setSearchInput] = useState('');

  // Handle category dropdown change
  const handleCategoryChange = (e) => {
    const category = e.target.value;
    setSelectedCategory(category);
    // Reset subcategory when main category changes
    setSelectedSubCategory('');
  };

  // Handle subcategory dropdown change
  const handleSubCategoryChange = (e) => {
    setSelectedSubCategory(e.target.value);
  };

  // Handle search action
  const handleSearch = () => {
    // Implement your search logic here
    console.log('Search performed', { 
      category: selectedCategory, 
      subCategory: selectedSubCategory, 
      searchInput 
    });

    // Optional: Add validation
    if (!selectedCategory) {
      alert('Please select a category');
      return;
    }

    // You can add your actual search implementation here
    // For example, make an API call, filter results, etc.
  };

  return (
    <div className="category-search-container">
      <div className="search-wrapper">
        <h2 className="page-title">Browse Your Category</h2>
        
        <div className="dropdowns-container">
          <div className="dropdown-wrapper">
            <select
              value={selectedCategory}
              onChange={handleCategoryChange}
              className="category-select"
            >
              <option value="">Please Select Category</option>
              <option value="womens-fashion">Women's Fashion</option>
              <option value="mens-fashion">Men's Fashion</option>
              <option value="kids-ware">Kid's Ware</option>
              <option value="home-kitchen">Home & Kitchen</option>
              <option value="beauty">Beauty</option>
              <option value="furniture">Furniture</option>
            </select>
          </div>

          <div className="dropdown-wrapper">
            <select
              value={selectedSubCategory}
              onChange={handleSubCategoryChange}
              className="category-select"
              disabled={!selectedCategory}
            >
              <option value="">Please Select Subcategory</option>
              {selectedCategory === 'womens-fashion' && (
                <>
                  <option value="womens-clothing">Clothing</option>
                  <option value="womens-accessories">Accessories</option>
                  <option value="womens-shoes">Shoes</option>
                </>
              )}
              {selectedCategory === 'mens-fashion' && (
                <>
                  <option value="mens-clothing">Clothing</option>
                  <option value="mens-accessories">Accessories</option>
                  <option value="mens-shoes">Shoes</option>
                </>
              )}
              {selectedCategory === 'kids-ware' && (
                <>
                  <option value="kids-clothing">Clothing</option>
                  <option value="kids-toys">Toys</option>
                  <option value="kids-accessories">Accessories</option>
                </>
              )}
              {selectedCategory === 'home-kitchen' && (
                <>
                  <option value="kitchen-appliances">Appliances</option>
                  <option value="home-decor">Home Decor</option>
                  <option value="cookware">Cookware</option>
                </>
              )}
              {selectedCategory === 'beauty' && (
                <>
                  <option value="skincare">Skincare</option>
                  <option value="makeup">Makeup</option>
                  <option value="haircare">Haircare</option>
                </>
              )}
              {selectedCategory === 'furniture' && (
                <>
                  <option value="living-room">Living Room</option>
                  <option value="bedroom">Bedroom</option>
                  <option value="office">Office Furniture</option>
                </>
              )}
            </select>
          </div>
        </div>

        <div className="or-divider">
          <span>--- OR ---</span>
        </div>

        <div className="search-input-wrapper">
          <input 
            type="text"
            placeholder="USSID/SKU/ListingId/GlobalIdValue/StyleCode"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            className="search-input"
          />
        </div>

        <div className="search-button-wrapper">
          <button 
            onClick={handleSearch}
            className="search-button"
          >
            <span className="search-icon">🔍</span>
            Search
          </button>
        </div>
      </div>
    </div>
  );
};

export default CategorySearchPage;