import React, { useState } from 'react';
import Sidebar from '../Common/Sidebar';
import './AddProducts.css';

const AddProducts = () => {
  const [category, setCategory] = useState('');
  const [subCategory, setSubCategory] = useState('');
  const [formFields, setFormFields] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);
  const [productImages, setProductImages] = useState([]);
  
  // Categories and their subcategories
  const categories = {
    "mens_fashion": "Men's Fashion",
    "womens_fashion": "Women's Fashion",
    "kids_wear": "Kids Wear",
    "home_furniture": "Home & Furniture",
    "beauty": "Beauty"
  };
  
  // Subcategories for each category
  const subCategories = {
    mens_fashion: ["T-Shirts", "Shirts", "Jeans", "Trousers", "Footwear", "Accessories"],
    womens_fashion: ["Sarees", "Kurtas", "Western Wear", "Footwear", "Accessories", "Jewellery"],
    kids_wear: ["Boys Clothing", "Girls Clothing", "Infant Wear", "Footwear", "Toys"],
    home_furniture: ["Furniture", "Kitchen & Dining", "Decor", "Bedding", "Lighting"],
    beauty: ["Makeup", "Skincare", "Haircare", "Fragrances", "Ayurvedic"]
  };
  
  // Field configurations based on category
  const fieldConfigurations = {
    mens_fashion: [
      { name: "title", label: "Product Title", type: "text", required: true },
      { name: "brand", label: "Brand", type: "text", required: true },
      { name: "price", label: "Price (₹)", type: "number", required: true },
      { name: "size", label: "Available Sizes", type: "checkbox", 
        options: ["S", "M", "L", "XL", "XXL"], required: true },
      { name: "color", label: "Color", type: "text", required: true },
      { name: "material", label: "Material", type: "text", required: true },
      { name: "occasion", label: "Occasion", type: "select", 
        options: ["Casual", "Formal", "Party", "Sports"], required: false },
      { name: "description", label: "Description", type: "textarea", required: true }
    ],
    
    womens_fashion: [
      { name: "title", label: "Product Title", type: "text", required: true },
      { name: "brand", label: "Brand", type: "text", required: true },
      { name: "price", label: "Price (₹)", type: "number", required: true },
      { name: "size", label: "Available Sizes", type: "checkbox", 
        options: ["XS", "S", "M", "L", "XL", "XXL"], required: true },
      { name: "color", label: "Color", type: "text", required: true },
      { name: "material", label: "Material", type: "text", required: true },
      { name: "occasion", label: "Occasion", type: "select", 
        options: ["Casual", "Formal", "Party", "Festive", "Wedding"], required: false },
      { name: "fabric_care", label: "Fabric Care", type: "text", required: false },
      { name: "description", label: "Description", type: "textarea", required: true }
    ],
    
    kids_wear: [
      { name: "title", label: "Product Title", type: "text", required: true },
      { name: "brand", label: "Brand", type: "text", required: true },
      { name: "price", label: "Price (₹)", type: "number", required: true },
      { name: "age_group", label: "Age Group", type: "select", 
        options: ["0-2 years", "2-5 years", "5-8 years", "8-12 years", "12-16 years"], required: true },
      { name: "size", label: "Available Sizes", type: "checkbox", 
        options: ["2Y", "4Y", "6Y", "8Y", "10Y", "12Y", "14Y", "16Y"], required: true },
      { name: "color", label: "Color", type: "text", required: true },
      { name: "material", label: "Material", type: "text", required: true },
      { name: "description", label: "Description", type: "textarea", required: true }
    ],
    
    home_furniture: [
      { name: "title", label: "Product Title", type: "text", required: true },
      { name: "brand", label: "Brand", type: "text", required: true },
      { name: "price", label: "Price (₹)", type: "number", required: true },
      { name: "dimensions", label: "Dimensions (LxWxH cm)", type: "text", required: true },
      { name: "weight", label: "Weight (kg)", type: "number", required: false },
      { name: "material", label: "Material", type: "text", required: true },
      { name: "color", label: "Color", type: "text", required: true },
      { name: "assembly_required", label: "Assembly Required", type: "radio", 
        options: ["Yes", "No"], required: true },
      { name: "warranty", label: "Warranty Period", type: "select", 
        options: ["No Warranty", "6 Months", "1 Year", "2 Years", "5 Years"], required: true },
      { name: "description", label: "Description", type: "textarea", required: true }
    ],
    
    beauty: [
      { name: "title", label: "Product Title", type: "text", required: true },
      { name: "brand", label: "Brand", type: "text", required: true },
      { name: "price", label: "Price (₹)", type: "number", required: true },
      { name: "quantity", label: "Quantity/Volume", type: "text", required: true },
      { name: "skin_type", label: "Suitable for Skin Type", type: "checkbox", 
        options: ["All Skin Types", "Oily", "Dry", "Combination", "Sensitive"], required: false },
      { name: "ingredients", label: "Key Ingredients", type: "textarea", required: true },
      { name: "expiry", label: "Shelf Life/Expiry", type: "text", required: true },
      { name: "organic", label: "Organic/Natural", type: "radio", 
        options: ["Yes", "No", "Partially"], required: false },
      { name: "description", label: "Description", type: "textarea", required: true }
    ]
  };

  // Handle category change
  const handleCategoryChange = (e) => {
    const selectedCategory = e.target.value;
    setCategory(selectedCategory);
    setSubCategory('');
    setFormFields({});
    setError(null);
    setSuccess(false);
  };

  // Handle subcategory change
  const handleSubCategoryChange = (e) => {
    setSubCategory(e.target.value);
    setError(null);
    setSuccess(false);
    
    // Initialize form fields based on the selected category
    if (category) {
      const initialFields = {};
      fieldConfigurations[category].forEach(field => {
        if (field.type === 'checkbox') {
          initialFields[field.name] = [];
        } else {
          initialFields[field.name] = '';
        }
      });
      setFormFields(initialFields);
    }
  };

  // Handle form field changes
  const handleFieldChange = (e, fieldName, fieldType) => {
    if (fieldType === 'checkbox') {
      const value = e.target.value;
      const isChecked = e.target.checked;
      
      setFormFields(prevFields => {
        const updatedValues = isChecked 
          ? [...prevFields[fieldName], value]
          : prevFields[fieldName].filter(item => item !== value);
        
        return { ...prevFields, [fieldName]: updatedValues };
      });
    } else {
      setFormFields({ ...formFields, [fieldName]: e.target.value });
    }
    
    setError(null);
    setSuccess(false);
  };

  // Handle image upload
  const handleImageUpload = (e) => {
    setProductImages(Array.from(e.target.files));
    setError(null);
    setSuccess(false);
  };

  // Reset form
  const resetForm = () => {
    setCategory('');
    setSubCategory('');
    setFormFields({});
    setProductImages([]);
    setError(null);
    setSuccess(false);
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(false);
    
    try {
      // Create FormData object to handle file uploads
      const formData = new FormData();
      
      // Add category and subcategory
      formData.append('category', category);
      formData.append('subCategory', subCategory);
      
      // Add all form fields
      Object.entries(formFields).forEach(([key, value]) => {
        if (Array.isArray(value)) {
          // Handle arrays (like checkbox values)
          formData.append(key, JSON.stringify(value));
        } else {
          formData.append(key, value);
        }
      });
      
      // Add product images
      productImages.forEach((image, index) => {
        formData.append(`productImage${index + 1}`, image);
      });
      
      // Make API request
      // Using a full URL with {{local}} prefix as mentioned in your requirements
      // The API endpoint might be expecting a different format or URL structure
      const apiUrl = 'https://e-commerce-node-js-apis.onrender.com/vendor/product/create';
      console.log('Sending request to:', apiUrl);
      
      const response = await fetch(apiUrl, {
        method: 'POST',
        body: formData,
        // Don't set Content-Type header - FormData will set it with correct boundary
        headers: {
          // Add any auth headers if needed
          'Accept': 'application/json',
        },
      });
      
      // Check response content type
      const contentType = response.headers.get("content-type");
      
      if (!response.ok) {
        if (contentType && contentType.includes("application/json")) {
          // Parse as JSON if the content type is JSON
          const errorData = await response.json();
          throw new Error(errorData.message || 'Failed to add product');
        } else {
          // If it's not JSON (likely HTML error page), throw generic error
          throw new Error(`Server error: ${response.status} ${response.statusText}`);
        }
      }
      
      // Only try to parse JSON if content type is JSON
      if (contentType && contentType.includes("application/json")) {
        const data = await response.json();
        console.log('Product added successfully:', data);
      } else {
        console.log('Product added successfully (no JSON response)');
      }
      
      setSuccess(true);
      resetForm();
    } catch (err) {
      console.error('Error adding product:', err);
      
      // Provide more helpful error messages based on error type
      if (err.name === 'TypeError' && err.message === 'Failed to fetch') {
        setError('Network error: Could not connect to the server. Please check your internet connection and ensure the server is running.');
      } else {
        setError(err.message || 'An error occurred while adding the product');
      }
      
      // Log additional debugging information
      console.log('Form data being sent:');
      console.log('- Category:', category);
      console.log('- SubCategory:', subCategory);
      console.log('- Fields:', formFields);
      console.log('- Images:', productImages.map(img => img.name));
    } finally {
      setLoading(false);
    }
  };

  // Render form fields based on configuration
  const renderFields = () => {
    if (!category || !subCategory) return null;

    return fieldConfigurations[category].map((field, index) => (
      <div className="form-group" key={index}>
        <label htmlFor={field.name}>
          {field.label} {field.required && <span className="required">*</span>}
        </label>
        
        {field.type === 'text' || field.type === 'number' ? (
          <input
            type={field.type}
            id={field.name}
            name={field.name}
            value={formFields[field.name] || ''}
            onChange={(e) => handleFieldChange(e, field.name, field.type)}
            required={field.required}
            className="form-control"
          />
        ) : field.type === 'textarea' ? (
          <textarea
            id={field.name}
            name={field.name}
            value={formFields[field.name] || ''}
            onChange={(e) => handleFieldChange(e, field.name, field.type)}
            required={field.required}
            className="form-control"
            rows="4"
          />
        ) : field.type === 'select' ? (
          <select
            id={field.name}
            name={field.name}
            value={formFields[field.name] || ''}
            onChange={(e) => handleFieldChange(e, field.name, field.type)}
            required={field.required}
            className="form-control"
          >
            <option value="">Select {field.label}</option>
            {field.options.map((option, i) => (
              <option key={i} value={option}>{option}</option>
            ))}
          </select>
        ) : field.type === 'checkbox' ? (
          <div className="checkbox-group">
            {field.options.map((option, i) => (
              <div className="checkbox-item" key={i}>
                <input
                  type="checkbox"
                  id={`${field.name}-${i}`}
                  name={field.name}
                  value={option}
                  checked={formFields[field.name]?.includes(option) || false}
                  onChange={(e) => handleFieldChange(e, field.name, field.type)}
                  className="form-checkbox"
                />
                <label htmlFor={`${field.name}-${i}`}>{option}</label>
              </div>
            ))}
          </div>
        ) : field.type === 'radio' ? (
          <div className="radio-group">
            {field.options.map((option, i) => (
              <div className="radio-item" key={i}>
                <input
                  type="radio"
                  id={`${field.name}-${i}`}
                  name={field.name}
                  value={option}
                  checked={formFields[field.name] === option}
                  onChange={(e) => handleFieldChange(e, field.name, field.type)}
                  required={field.required}
                  className="form-radio"
                />
                <label htmlFor={`${field.name}-${i}`}>{option}</label>
              </div>
            ))}
          </div>
        ) : null}
      </div>
    ));
  };

  return (
    <div className="admin-dashboard-container">
      <div className="sidebar-container">
        <Sidebar />
      </div>
      
      <div className="content-container">
        <div className="product-listing-container">
          <h2>Add New Product</h2>
          
          {success && (
            <div className="success-message">
              Product added successfully!
            </div>
          )}
          
          {error && (
            <div className="error-message">
              {error}
            </div>
          )}
          
          <form onSubmit={handleSubmit} className="product-form">
            <div className="form-group">
              <label htmlFor="category">Category <span className="required">*</span></label>
              <select
                id="category"
                name="category"
                value={category}
                onChange={handleCategoryChange}
                required
                className="form-control"
                disabled={loading}
              >
                <option value="">Select Category</option>
                {Object.entries(categories).map(([key, value]) => (
                  <option key={key} value={key}>{value}</option>
                ))}
              </select>
            </div>

            {category && (
              <div className="form-group">
                <label htmlFor="subCategory">Sub-Category <span className="required">*</span></label>
                <select
                  id="subCategory"
                  name="subCategory"
                  value={subCategory}
                  onChange={handleSubCategoryChange}
                  required
                  className="form-control"
                  disabled={loading}
                >
                  <option value="">Select Sub-Category</option>
                  {subCategories[category]?.map((subCat, index) => (
                    <option key={index} value={subCat}>{subCat}</option>
                  ))}
                </select>
              </div>
            )}

            {renderFields()}

            {subCategory && (
              <div className="form-group image-upload">
                <label htmlFor="productImages">Product Images <span className="required">*</span></label>
                <input
                  type="file"
                  id="productImages"
                  name="productImages"
                  multiple
                  accept="image/*"
                  required
                  className="form-control"
                  onChange={handleImageUpload}
                  disabled={loading}
                />
                <small>Upload at least 3 high-quality images. Main image should be on white background.</small>
                {productImages.length > 0 && (
                  <div className="selected-files">
                    <p>{productImages.length} files selected</p>
                  </div>
                )}
              </div>
            )}

            {subCategory && (
              <div className="form-actions">
                <button 
                  type="submit" 
                  className="btn-submit" 
                  disabled={loading}
                >
                  {loading ? 'Adding Product...' : 'Add Product'}
                </button>
                <button 
                  type="button" 
                  className="btn-reset" 
                  onClick={resetForm}
                  disabled={loading}
                >
                  Reset Form
                </button>
              </div>
            )}
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddProducts;