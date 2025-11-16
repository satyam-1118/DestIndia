import React, { useState } from 'react';
import { ChevronDown, ChevronUp, X } from 'lucide-react';
import './FilterSideBar.css';

const FilterSideBar = ({ isOpen, onClose, activeFilters, onApplyFilters }) => {
  const [localFilters, setLocalFilters] = useState(activeFilters);
  const [expandedCategories, setExpandedCategories] = useState({});

  // Using the categories from your Navbar
  const categories = {
    "Women's Fashion": {
      subcategories: [
        {
          title: "Shop All Ethnic Wear",
          items: ["Kurtis & Kurtas", "Suits", "Sarees", "Lehengas", "Bottoms", "Blouses & Fabrics", "Dupattas", "Ethnic dresses"]
        },
        {
          title: "Shop All Western Wear",
          items: ["Tops & T-shirts", "Dresses", "Jeans", "Shirts", "Trousers", "Skirts"]
        },
        // Add other subcategories as needed
      ]
    },
    "Men's Fashion": {
      subcategories: [
        {
          title: "Tops",
          items: ["T-shirts", "Polo T-shirts", "Shirts", "Formal Shirts", "Sweatshirts"]
        },
        {
          title: "Bottoms",
          items: ["Jeans", "Chinos", "Trousers", "Formal Trousers", "Shorts"]
        },
        // Add other subcategories as needed
      ]
    },
    // Add other main categories
  };

  const toggleCategory = (category) => {
    setExpandedCategories(prev => ({
      ...prev,
      [category]: !prev[category]
    }));
  };

  const handleFilterChange = (category, subcategory, item) => {
    const filterKey = `${category}|${subcategory}|${item}`;
    setLocalFilters(prev => {
      const updated = { ...prev };
      if (!updated.categories) updated.categories = [];
      
      const index = updated.categories.indexOf(filterKey);
      if (index === -1) {
        updated.categories = [...updated.categories, filterKey];
      } else {
        updated.categories = updated.categories.filter(cat => cat !== filterKey);
      }
      
      return updated;
    });
  };

  const priceRanges = [
    { label: 'Under ₹500', value: '0-500' },
    { label: '₹500 - ₹1000', value: '500-1000' },
    { label: '₹1000 - ₹2000', value: '1000-2000' },
    { label: 'Above ₹2000', value: '2000+' }
  ];

  const discounts = [
    { label: '10% or more', value: '10' },
    { label: '25% or more', value: '25' },
    { label: '50% or more', value: '50' },
    { label: '70% or more', value: '70' }
  ];

  return (
    <div className={`filter-sidebar ${isOpen ? 'open' : ''}`}>
      <div className="filter-header">
        <h2>Filters</h2>
        <button onClick={onClose} className="close-button">
          <X size={24} />
        </button>
      </div>

      <div className="filter-content">
        {/* Categories */}
        <div className="filter-section">
          <h3>Categories</h3>
          {Object.entries(categories).map(([category, { subcategories }]) => (
            <div key={category} className="category-group">
              <button
                className="category-toggle"
                onClick={() => toggleCategory(category)}
              >
                {category}
                {expandedCategories[category] ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
              </button>
              
              {expandedCategories[category] && (
                <div className="subcategories-list">
                  {subcategories.map((subcat, idx) => (
                    <div key={idx} className="subcategory-group">
                      <h4>{subcat.title}</h4>
                      <div className="items-list">
                        {subcat.items.map((item, itemIdx) => (
                          <label key={itemIdx} className="filter-checkbox-label">
                            <input
                              type="checkbox"
                              checked={localFilters.categories?.includes(
                                `${category}|${subcat.title}|${item}`
                              )}
                              onChange={() => handleFilterChange(category, subcat.title, item)}
                              className="filter-checkbox"
                            />
                            {item}
                          </label>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Price Range */}
        <div className="filter-section">
          <h3>Price Range</h3>
          {priceRanges.map((range, idx) => (
            <label key={idx} className="filter-checkbox-label">
              <input
                type="checkbox"
                checked={localFilters.priceRanges?.includes(range.value)}
                onChange={() => {
                  setLocalFilters(prev => ({
                    ...prev,
                    priceRanges: prev.priceRanges?.includes(range.value)
                      ? prev.priceRanges.filter(r => r !== range.value)
                      : [...(prev.priceRanges || []), range.value]
                  }));
                }}
                className="filter-checkbox"
              />
              {range.label}
            </label>
          ))}
        </div>

        {/* Discounts */}
        <div className="filter-section">
          <h3>Discounts</h3>
          {discounts.map((discount, idx) => (
            <label key={idx} className="filter-checkbox-label">
              <input
                type="checkbox"
                checked={localFilters.discounts?.includes(discount.value)}
                onChange={() => {
                  setLocalFilters(prev => ({
                    ...prev,
                    discounts: prev.discounts?.includes(discount.value)
                      ? prev.discounts.filter(d => d !== discount.value)
                      : [...(prev.discounts || []), discount.value]
                  }));
                }}
                className="filter-checkbox"
              />
              {discount.label}
            </label>
          ))}
        </div>
      </div>

      <div className="filter-actions">
        <button
          className="apply-button"
          onClick={() => onApplyFilters(localFilters)}
        >
          Apply Filters
        </button>
        <button
          className="clear-button"
          onClick={() => {
            setLocalFilters({
              categories: [],
              priceRanges: [],
              discounts: []
            });
          }}
        >
          Clear All
        </button>
      </div>
    </div>
  );
};

export default FilterSideBar;