import React, { useState, useRef } from 'react';
import './CreateNewProduct.css';

// Categories Configuration (same as previous implementation)
const CATEGORIES = {
    men: {
      name: 'Men',
      subcategories: {
        clothing: {
          name: 'Clothing',
          types: [
            'T-Shirts', 'Shirts', 'Polo Shirts', 'Formal Shirts', 
            'Jeans', 'Trousers', 'Chinos', 'Shorts', 
            'Jackets', 'Sweaters', 'Sweatshirts', 'Hoodies',
            'Suits', 'Blazers', 'Ethnic Wear', 'Tracksuits'
          ],
          attributes: {
            sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL', '3XL'],
            colors: ['White', 'Black', 'Blue', 'Gray', 'Navy', 'Green', 'Red', 'Brown'],
            material: ['Cotton', 'Polyester', 'Wool', 'Linen', 'Silk', 'Blend']
          }
        },
        footwear: {
          name: 'Footwear',
          types: [
            'Casual Shoes', 'Formal Shoes', 'Sports Shoes', 
            'Sneakers', 'Boots', 'Sandals', 'Flip Flops', 
            'Running Shoes', 'Loafers', 'Slip-ons'
          ],
          attributes: {
            sizes: ['6', '7', '8', '9', '10', '11', '12'],
            colors: ['Black', 'Brown', 'White', 'Blue', 'Gray', 'Tan'],
            material: ['Leather', 'Suede', 'Canvas', 'Synthetic']
          }
        },
        accessories: {
          name: 'Accessories',
          types: [
            'Watches', 'Belts', 'Wallets', 'Sunglasses', 
            'Caps', 'Ties', 'Scarves', 'Backpacks', 
            'Messenger Bags', 'Socks', 'Handkerchiefs'
          ],
          attributes: {
            colors: ['Black', 'Brown', 'Blue', 'Gray', 'Navy'],
            material: ['Leather', 'Cotton', 'Metal', 'Fabric']
          }
        },
        innerwear: {
          name: 'Innerwear',
          types: [
            'Briefs', 'Boxers', 'Trunks', 'Vests', 
            'Thermal Wear', 'Loungewear', 'Night Suits'
          ],
          attributes: {
            sizes: ['S', 'M', 'L', 'XL', 'XXL'],
            colors: ['White', 'Black', 'Gray', 'Navy'],
            material: ['Cotton', 'Modal', 'Polyester', 'Silk']
          }
        },
        sportswear: {
          name: 'Sportswear',
          types: [
            'Sports T-Shirts', 'Sports Shorts', 'Track Pants', 
            'Compression Wear', 'Sports Jackets', 'Gym Wear', 
            'Swimming Wear', 'Athletic Socks'
          ],
          attributes: {
            sizes: ['S', 'M', 'L', 'XL', 'XXL'],
            colors: ['Black', 'Blue', 'Gray', 'Green', 'Red'],
            material: ['Polyester', 'Spandex', 'Nylon', 'Elastane']
          }
        }
      }
    },
    women: {
      name: 'Women',
      subcategories: {
        clothing: {
          name: 'Clothing',
          types: [
            'Tops', 'T-Shirts', 'Shirts', 'Blouses', 'Tunics', 
            'Kurtis', 'Dresses', 'Skirts', 'Ethnic Wear', 
            'Sarees', 'Lehengas', 'Salwar Suits', 'Jeans', 
            'Trousers', 'Shorts', 'Jackets', 'Sweaters'
          ],
          attributes: {
            sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
            colors: ['White', 'Black', 'Pink', 'Blue', 'Red', 'Green', 'Purple'],
            material: ['Cotton', 'Silk', 'Chiffon', 'Georgette', 'Rayon', 'Polyester']
          }
        },
        footwear: {
          name: 'Footwear',
          types: [
            'Heels', 'Flats', 'Sandals', 'Boots', 'Sneakers', 
            'Casual Shoes', 'Wedges', 'Ballerinas', 'Pumps'
          ],
          attributes: {
            sizes: ['3', '4', '5', '6', '7', '8', '9'],
            colors: ['Black', 'Nude', 'White', 'Blue', 'Red', 'Silver'],
            material: ['Leather', 'Synthetic', 'Fabric', 'Suede']
          }
        },
        accessories: {
          name: 'Accessories',
          types: [
            'Handbags', 'Clutches', 'Wallets', 'Scarves', 
            'Stoles', 'Jewelry', 'Watches', 'Sunglasses', 
            'Hair Accessories', 'Belts'
          ],
          attributes: {
            colors: ['Black', 'Brown', 'Gold', 'Silver', 'Multicolor'],
            material: ['Leather', 'Metal', 'Fabric', 'Synthetic']
          }
        },
        innerwear: {
          name: 'Innerwear',
          types: [
            'Bras', 'Panties', 'Shapewear', 'Camisoles', 
            'Slips', 'Thermal Wear', 'Loungewear'
          ],
          attributes: {
            sizes: ['28', '30', '32', '34', '36', '38'],
            colors: ['White', 'Black', 'Nude', 'Skin', 'Multicolor'],
            material: ['Cotton', 'Nylon', 'Spandex', 'Lace']
          }
        },
        sportswear: {
          name: 'Sportswear',
          types: [
            'Sports Tops', 'Sports Bras', 'Track Pants', 
            'Sports Shorts', 'Leggings', 'Yoga Wear', 
            'Running Wear', 'Swimming Wear'
          ],
          attributes: {
            sizes: ['XS', 'S', 'M', 'L', 'XL'],
            colors: ['Black', 'Blue', 'Pink', 'Gray', 'Purple'],
            material: ['Polyester', 'Spandex', 'Nylon', 'Cotton Blend']
          }
        }
      }
    },
    kids: {
      name: 'Kids',
      subcategories: {
        boysClothing: {
          name: 'Boys Clothing',
          types: [
            'T-Shirts', 'Shirts', 'Shorts', 'Jeans', 
            'Track Pants', 'Sweaters', 'Jackets', 'Ethnic Wear'
          ],
          attributes: {
            sizes: ['2-3Y', '3-4Y', '4-5Y', '5-6Y', '6-7Y', '7-8Y', '8-9Y', '9-10Y'],
            colors: ['Blue', 'Red', 'Green', 'Gray', 'Navy', 'Black'],
            material: ['Cotton', 'Polyester', 'Blend']
          }
        },
        girlsClothing: {
          name: 'Girls Clothing',
          types: [
            'Dresses', 'Tops', 'Skirts', 'T-Shirts', 
            'Shorts', 'Jeans', 'Ethnic Wear', 'Leggings'
          ],
          attributes: {
            sizes: ['2-3Y', '3-4Y', '4-5Y', '5-6Y', '6-7Y', '7-8Y', '8-9Y', '9-10Y'],
            colors: ['Pink', 'Purple', 'Blue', 'Red', 'Yellow', 'White'],
            material: ['Cotton', 'Polyester', 'Chiffon', 'Silk']
          }
        },
        footwear: {
          name: 'Footwear',
          types: [
            'Casual Shoes', 'School Shoes', 'Sandals', 
            'Sneakers', 'Flip Flops', 'Party Shoes'
          ],
          attributes: {
            sizes: ['4', '5', '6', '7', '8', '9', '10'],
            colors: ['Blue', 'Red', 'Black', 'White', 'Pink'],
            material: ['Leather', 'Synthetic', 'Canvas']
          }
        },
        accessories: {
          name: 'Accessories',
          types: [
            'Bags', 'Caps', 'Socks', 'Belts', 
            'Hair Accessories', 'Watches'
          ],
          attributes: {
            colors: ['Multicolor', 'Blue', 'Pink', 'Red', 'Yellow'],
            material: ['Cotton', 'Synthetic', 'Fabric']
          }
        }
      }
    },
    homeAndKitchen: {
      name: 'Home & Kitchen',
      subcategories: {
        kitchenAppliances: {
          name: 'Kitchen Appliances',
          types: [
            'Mixers', 'Grinders', 'Food Processors', 
            'Juicers', 'Blenders', 'Electric Kettles', 
            'Toasters', 'Microwave Ovens', 'Induction Cooktops'
          ],
          attributes: {
            colors: ['White', 'Black', 'Stainless Steel', 'Silver'],
            capacity: ['500W', '750W', '1000W', '1500W'],
            material: ['Stainless Steel', 'Plastic', 'Glass']
          }
        },
        cookware: {
          name: 'Cookware',
          types: [
            'Pots', 'Pans', 'Kadai', 'Pressure Cookers', 
            'Tawas', 'Griddles', 'Cooking Utensils'
          ],
          attributes: {
            material: ['Stainless Steel', 'Aluminum', 'Non-Stick', 'Cast Iron'],
            colors: ['Silver', 'Black', 'Gray'],
            sizes: ['Small', 'Medium', 'Large']
          }
        },
        homeDecor: {
          name: 'Home Decor',
          types: [
            'Wall Decor', 'Frames', 'Clocks', 'Showpieces', 
            'Candles', 'Vases', 'Cushion Covers', 'Rugs'
          ],
          attributes: {
            colors: ['White', 'Black', 'Brown', 'Multicolor'],
            material: ['Wood', 'Metal', 'Ceramic', 'Glass', 'Fabric'],
            styles: ['Modern', 'Traditional', 'Minimalist', 'Rustic']
          }
        }
      }
    },
    furniture: {
      name: 'Furniture',
      subcategories: {
        livingRoom: {
          name: 'Living Room',
          types: [
            'Sofas', 'Sofa Sets', 'Recliners', 'Chairs', 
            'Coffee Tables', 'TV Units', 'Cabinets'
          ],
          attributes: {
            material: ['Wood', 'Leather', 'Fabric', 'Metal'],
            colors: ['Brown', 'Black', 'Gray', 'Beige'],
            styles: ['Modern', 'Classic', 'Contemporary', 'Minimalist']
          }
        },
        bedroom: {
          name: 'Bedroom',
          types: [
            'Beds', 'Wardrobes', 'Mattresses', 'Dressing Tables', 
            'Bedside Tables', 'Chest of Drawers'
          ],
          attributes: {
            material: ['Wood', 'Metal', 'Engineered Wood'],
            colors: ['Brown', 'White', 'Black', 'Gray'],
            sizes: ['Single', 'Double', 'Queen', 'King']
          }
        }
      }
    },
    beauty: {
      name: 'Beauty',
      subcategories: {
        skincare: {
          name: 'Skincare',
          types: [
            'Face Wash', 'Moisturizers', 'Serums', 'Face Masks', 
            'Toners', 'Sunscreen', 'Night Creams', 'Eye Creams'
          ],
          attributes: {
            skinType: ['Oily', 'Dry', 'Combination', 'Sensitive', 'Normal'],
            concerns: ['Acne', 'Aging', 'Pigmentation', 'Hydration'],
            sizes: ['50ml', '100ml', '30ml']
          }
        },
        makeup: {
          name: 'Makeup',
          types: [
            'Foundation', 'Concealer', 'Compact', 'Blush', 
            'Lipstick', 'Lip Gloss', 'Eyeliner', 'Mascara', 
            'Eyeshadow', 'Makeup Brushes'
          ],
          attributes: {
            shades: ['Fair', 'Medium', 'Dark', 'Deep'],
            finish: ['Matte', 'Dewy', 'Shimmer', 'Satin'],
            brands: ['Maybelline', 'L\'Oreal', 'MAC', 'Lakme']
          }
        },
        haircare: {
          name: 'Haircare',
          types: [
            'Shampoo', 'Conditioner', 'Hair Oil', 'Hair Serum', 
            'Hair Masks', 'Leave-in Treatments', 'Hair Color'
          ],
          attributes: {
            hairType: ['Normal', 'Dry', 'Oily', 'Damaged', 'Colored'],
            concerns: ['Dandruff', 'Hair Fall', 'Frizz', 'Smoothening'],
            sizes: ['100ml', '200ml', '250ml']
          }
        }
      }
    }
  };
  


const CreateNewProduct = () => {
  const [step, setStep] = useState(1);
  const [productData, setProductData] = useState({
    category: '',
    subcategory: '',
    type: '',
    attributes: {
      selectedSizes: [],
      selectedColors: [],
      otherAttributes: {}
    },
    details: {
      name: '',
      description: '',
      price: '',
      stock: '',
      brand: ''
    },
    images: []
  });

  const fileInputRef = useRef(null);

  // Category and Subcategory Selection Handlers
  const handleCategoryChange = (category) => {
    setProductData(prev => ({
      ...prev,
      category,
      subcategory: '',
      type: '',
      attributes: {
        selectedSizes: [],
        selectedColors: [],
        otherAttributes: {}
      }
    }));
  };

  const handleSubcategoryChange = (subcategory) => {
    setProductData(prev => ({
      ...prev,
      subcategory,
      type: '',
      attributes: {
        selectedSizes: [],
        selectedColors: [],
        otherAttributes: {}
      }
    }));
  };

  // Attribute Selection Handlers
  const toggleSizeSelection = (size) => {
    setProductData(prev => ({
      ...prev,
      attributes: {
        ...prev.attributes,
        selectedSizes: prev.attributes.selectedSizes.includes(size)
          ? prev.attributes.selectedSizes.filter(s => s !== size)
          : [...prev.attributes.selectedSizes, size]
      }
    }));
  };

  const toggleColorSelection = (color) => {
    setProductData(prev => ({
      ...prev,
      attributes: {
        ...prev.attributes,
        selectedColors: prev.attributes.selectedColors.includes(color)
          ? prev.attributes.selectedColors.filter(c => c !== color)
          : [...prev.attributes.selectedColors, color]
      }
    }));
  };

  const handleOtherAttributeChange = (attribute, value) => {
    setProductData(prev => ({
      ...prev,
      attributes: {
        ...prev.attributes,
        otherAttributes: {
          ...prev.attributes.otherAttributes,
          [attribute]: value
        }
      }
    }));
  };

  // Image Upload Handlers
  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files).slice(0, 5);
    setProductData(prev => ({
      ...prev,
      images: files
    }));
  };

  const removeImage = (indexToRemove) => {
    setProductData(prev => ({
      ...prev,
      images: prev.images.filter((_, index) => index !== indexToRemove)
    }));
  };

  // Details Update Handler
  const updateDetails = (field, value) => {
    setProductData(prev => ({
      ...prev,
      details: {
        ...prev.details,
        [field]: value
      }
    }));
  };

  // Step Navigation
  const nextStep = () => {
    if (step < 4) setStep(prev => prev + 1);
  };

  const prevStep = () => {
    if (step > 1) setStep(prev => prev - 1);
  };

  // Form Submission
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Final Product Data:', productData);
    alert('Product Added Successfully!');
  };

  // Render Methods for Each Step
  const renderStepOne = () => (
    <div className="step-one">
      <div className="form-group">
        <label>Select Category *</label>
        <select 
          value={productData.category} 
          onChange={(e) => handleCategoryChange(e.target.value)}
          required
        >
          <option value="">Select Category</option>
          {Object.keys(CATEGORIES).map(category => (
            <option key={category} value={category}>
              {CATEGORIES[category].name}
            </option>
          ))}
        </select>
      </div>

      {productData.category && (
        <div className="form-group">
          <label>Select Subcategory *</label>
          <select 
            value={productData.subcategory}
            onChange={(e) => handleSubcategoryChange(e.target.value)}
            required
          >
            <option value="">Select Subcategory</option>
            {Object.keys(CATEGORIES[productData.category].subcategories).map(subcategory => (
              <option key={subcategory} value={subcategory}>
                {CATEGORIES[productData.category].subcategories[subcategory].name}
              </option>
            ))}
          </select>
        </div>
      )}

      {productData.subcategory && (
        <div className="form-group">
          <label>Select Type *</label>
          <select 
            value={productData.type}
            onChange={(e) => setProductData(prev => ({
              ...prev,
              type: e.target.value,
              attributes: {
                selectedSizes: [],
                selectedColors: [],
                otherAttributes: {}
              }
            }))}
            required
          >
            <option value="">Select Type</option>
            {CATEGORIES[productData.category].subcategories[productData.subcategory].types.map(type => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>
      )}
    </div>
  );

  const renderStepTwo = () => {
    const categoryAttrs = CATEGORIES[productData.category].subcategories[productData.subcategory].attributes;
    
    return (
      <div className="step-two">
        {/* Size Selection */}
        {categoryAttrs.sizes && (
          <div className="attribute-group">
            <h3>Select Sizes</h3>
            <div className="attribute-options">
              {categoryAttrs.sizes.map(size => (
                <label key={size} className="attribute-option">
                  <input
                    type="checkbox"
                    checked={productData.attributes.selectedSizes.includes(size)}
                    onChange={() => toggleSizeSelection(size)}
                  />
                  {size}
                </label>
              ))}
            </div>
          </div>
        )}

        {/* Color Selection */}
        {categoryAttrs.colors && (
          <div className="attribute-group">
            <h3>Select Colors</h3>
            <div className="attribute-options">
              {categoryAttrs.colors.map(color => (
                <label key={color} className="attribute-option">
                  <input
                    type="checkbox"
                    checked={productData.attributes.selectedColors.includes(color)}
                    onChange={() => toggleColorSelection(color)}
                  />
                  {color}
                </label>
              ))}
            </div>
          </div>
        )}

        {/* Other Attributes */}
        {Object.keys(categoryAttrs)
          .filter(attr => 
            attr !== 'sizes' && 
            attr !== 'colors' && 
            Array.isArray(categoryAttrs[attr])
          )
          .map(attribute => (
            <div key={attribute} className="attribute-group">
              <h3>{attribute.charAt(0).toUpperCase() + attribute.slice(1)}</h3>
              <select
                value={productData.attributes.otherAttributes[attribute] || ''}
                onChange={(e) => handleOtherAttributeChange(attribute, e.target.value)}
              >
                <option value="">Select {attribute}</option>
                {categoryAttrs[attribute].map(option => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>
          ))}
      </div>
    );
  };

  const renderStepThree = () => (
    <div className="step-three">
      <div className="form-group">
        <label>Product Name *</label>
        <input
          type="text"
          value={productData.details.name}
          onChange={(e) => updateDetails('name', e.target.value)}
          required
          placeholder="Enter product name"
        />
      </div>

      <div className="form-group">
        <label>Description *</label>
        <textarea
          value={productData.details.description}
          onChange={(e) => updateDetails('description', e.target.value)}
          required
          placeholder="Enter product description"
          rows="4"
        />
      </div>

      <div className="price-stock-group">
        <div className="form-group">
          <label>Price *</label>
          <input
            type="number"
            value={productData.details.price}
            onChange={(e) => updateDetails('price', e.target.value)}
            required
            placeholder="Enter price"
            min="0"
          />
        </div>

        <div className="form-group">
          <label>Stock *</label>
          <input
            type="number"
            value={productData.details.stock}
            onChange={(e) => updateDetails('stock', e.target.value)}
            required
            placeholder="Enter stock quantity"
            min="0"
          />
        </div>
      </div>

      <div className="form-group">
        <label>Brand</label>
        <input
          type="text"
          value={productData.details.brand}
          onChange={(e) => updateDetails('brand', e.target.value)}
          placeholder="Enter brand name"
        />
      </div>
    </div>
  );

  const renderStepFour = () => (
    <div className="step-four">
      <div className="form-group">
        <label>Upload Product Images *</label>
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleImageUpload}
          multiple
          accept="image/*"
          style={{ display: 'none' }}
        />
        <button 
          type="button" 
          onClick={() => fileInputRef.current.click()}
          disabled={productData.images.length >= 5}
        >
          {productData.images.length >= 5 ? 'Max Images Reached' : 'Upload Images'}
        </button>
      </div>

      <div className="image-preview">
        {productData.images.map((image, index) => (
          <div key={index} className="image-preview-item">
            <img 
              src={URL.createObjectURL(image)} 
              alt={`Product ${index + 1}`} 
            />
            <button 
              type="button" 
              onClick={() => removeImage(index)}
              className="remove-image-btn"
            >
              ×
            </button>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="create-new-product">
      <form onSubmit={handleSubmit}>
        <h2>Add New Product</h2>
        
        {/* Render different steps based on current step */}
        {step === 1 && renderStepOne()}
        {step === 2 && renderStepTwo()}
        {step === 3 && renderStepThree()}
        {step === 4 && renderStepFour()}
        
        {/* Navigation Buttons */}
        <div className="form-navigation">
          {step > 1 && (
            <button 
              type="button" 
              onClick={prevStep} 
              className="btn btn-secondary"
            >
              Previous
            </button>
          )}
          
          {step < 4 ? (
            <button 
              type="button" 
              onClick={nextStep} 
              className="btn btn-primary"
            >
              Next
            </button>
          ) : (
            <button 
              type="submit" 
              className="btn btn-success"
            >
              Submit Product
            </button>
          )}
        </div>
      </form>
    </div>
  );
};

export default CreateNewProduct;