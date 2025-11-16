import React, { useState, useEffect } from 'react';
import './ListedProductList.css';

// Main Product List Component
const ListedProductList = () => {
  // Initialize state from localStorage or use default product
  const [products, setProducts] = useState(() => {
    // Try to get products from localStorage
    const savedProducts = localStorage.getItem('products');
    
    // If products exist in localStorage, parse and return them
    if (savedProducts) {
      try {
        return JSON.parse(savedProducts);
      } catch (error) {
        console.error('Error parsing saved products:', error);
      }
    }
    
    // If no saved products, return default product
    return [
      {
        id: '1',
        name: 'gfds',
        category: 'jeans',
        price: 322,
        originalPrice: 423,
        stock: 21,
        status: 'active'
      }
    ];
  });
  
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  // Save products to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('products', JSON.stringify(products));
  }, [products]);

  // Validation function to check if a product already exists
  const isProductUnique = (newProduct, excludeId = null) => {
    return !products.some(
      product => 
        product.id !== excludeId && 
        product.name.toLowerCase() === newProduct.name.toLowerCase()
    );
  };

  // Add New Product
  const handleAddProduct = (newProduct) => {
    // Trim and validate product name
    const trimmedProduct = {
      ...newProduct,
      name: newProduct.name.trim()
    };

    // Check for unique product name
    if (!isProductUnique(trimmedProduct)) {
      setErrorMessage('A product with this name already exists.');
      return;
    }

    // Generate unique ID
    const productWithId = {
      ...trimmedProduct,
      id: (products.length + 1).toString()
    };

    // Add product and reset dialog
    const updatedProducts = [...products, productWithId];
    setProducts(updatedProducts);
    setIsAddDialogOpen(false);
    setErrorMessage('');
  };

  // Edit Product
  const handleEditProduct = (updatedProduct) => {
    // Trim and validate product name
    const trimmedProduct = {
      ...updatedProduct,
      name: updatedProduct.name.trim()
    };

    // Check for unique product name (excluding current product)
    if (!isProductUnique(trimmedProduct, updatedProduct.id)) {
      setErrorMessage('A product with this name already exists.');
      return;
    }

    // Update product list
    const updatedProducts = products.map(p => 
      p.id === updatedProduct.id ? trimmedProduct : p
    );
    setProducts(updatedProducts);
    setIsEditDialogOpen(false);
    setSelectedProduct(null);
    setErrorMessage('');
  };

  // Delete Product
  const handleDeleteProduct = (productId) => {
    // Filter out the product with the given ID
    const updatedProducts = products.filter(p => p.id !== productId);
    
    // Renumber the IDs to maintain consistency
    const renumberedProducts = updatedProducts.map((product, index) => ({
      ...product,
      id: (index + 1).toString()
    }));

    setProducts(renumberedProducts);
  };

  // Reset all products to default state
  const handleResetProducts = () => {
    const defaultProducts = [
      {
        id: '1',
        name: 'gfds',
        category: 'jeans',
        price: 322,
        originalPrice: 423,
        stock: 21,
        status: 'active'
      }
    ];
    
    setProducts(defaultProducts);
    localStorage.setItem('products', JSON.stringify(defaultProducts));
  };

  // Open Edit Dialog
  const openEditDialog = (product) => {
    setSelectedProduct(product);
    setIsEditDialogOpen(true);
    setErrorMessage('');
  };

  return (
    <div className="product-list-container">
      <div className="product-list-header">
        <h2> Products</h2>
        <div className="header-actions">
          <button 
            className="add-product-btn"
            onClick={() => {
              setIsAddDialogOpen(true);
              setErrorMessage('');
            }}
          >
            + Add New Product
          </button>
      
        </div>
      </div>

      {/* Error Message */}
      {errorMessage && (
        <div className="error-message">
          {errorMessage}
        </div>
      )}

      <div className="product-grid">
        {products.map(product => (
          <div 
            key={product.id} 
            className="product-card"
          >
            <div className="product-details">
              <h3>{product.name}</h3>
              <p>Category: {product.category}</p>
              <div className="product-pricing">
                <span className="current-price">₹{product.price}</span>
                {product.originalPrice && (
                  <span className="original-price">₹{product.originalPrice}</span>
                )}
              </div>
              <p className="product-stock">
                In Stock: {product.stock} - {product.status}
              </p>
            </div>
            <div className="product-actions">
              <button 
                className="edit-btn"
                onClick={() => openEditDialog(product)}
              >
                Edit
              </button>
              <button 
                className="delete-btn"
                onClick={() => handleDeleteProduct(product.id)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Product Dialog */}
      {(isAddDialogOpen || isEditDialogOpen) && (
        <ProductDialog 
          isOpen={isAddDialogOpen || isEditDialogOpen}
          onClose={() => {
            setIsAddDialogOpen(false);
            setIsEditDialogOpen(false);
            setErrorMessage('');
          }}
          onSubmit={isEditDialogOpen ? handleEditProduct : handleAddProduct}
          initialProduct={selectedProduct}
          errorMessage={errorMessage}
        />
      )}
    </div>
  );
};

// Product Dialog Component
const ProductDialog = ({ 
  isOpen, 
  onClose, 
  onSubmit, 
  initialProduct,
  errorMessage 
}) => {
  const [product, setProduct] = useState(initialProduct || {
    name: '',
    category: 'jeans',
    price: 0,
    originalPrice: '',
    stock: 0,
    status: 'active'
  });

  // Reset form when dialog opens
  useEffect(() => {
    if (initialProduct) {
      setProduct(initialProduct);
    } else {
      // Reset to default values
      setProduct({
        name: '',
        category: 'jeans',
        price: 0,
        originalPrice: '',
        stock: 0,
        status: 'active'
      });
    }
  }, [initialProduct, isOpen]);

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validate required fields
    if (!product.name.trim()) {
      alert('Product name is required');
      return;
    }

    if (product.price <= 0) {
      alert('Price must be greater than 0');
      return;
    }

    if (product.stock < 0) {
      alert('Stock cannot be negative');
      return;
    }

    // If editing, preserve the original ID
    const productToSubmit = initialProduct 
      ? { ...product, id: initialProduct.id }
      : product;

    onSubmit(productToSubmit);
  };

  return (
    <div className={`product-dialog ${isOpen ? 'open' : ''}`}>
      <div className="product-dialog-content">
        <h2>{initialProduct ? 'Edit Product' : 'Add New Product'}</h2>
        
        {/* Error Message */}
        {errorMessage && (
          <div className="dialog-error-message">
            {errorMessage}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Name</label>
            <input 
              type="text"
              value={product.name}
              onChange={(e) => setProduct({...product, name: e.target.value})}
              required
              placeholder="Enter product name"
            />
          </div>

          <div className="form-group">
            <label>Category</label>
            <select 
              value={product.category}
              onChange={(e) => setProduct({...product, category: e.target.value})}
            >
              <option value="jeans">Jeans</option>
              <option value="shirts">Shirts</option>
              <option value="pants">Pants</option>
              <option value="shorts">Shorts</option>
              <option value="jackets">Jackets</option>
            </select>
          </div>

          <div className="form-group">
            <label>Price</label>
            <input 
              type="number"
              value={product.price}
              onChange={(e) => setProduct({...product, price: Number(e.target.value)})}
              required
              min="0"
              placeholder="Enter product price"
            />
          </div>

          <div className="form-group">
            <label>Original Price (Optional)</label>
            <input 
              type="number"
              value={product.originalPrice || ''}
              onChange={(e) => setProduct({
                ...product, 
                originalPrice: e.target.value ? Number(e.target.value) : ''
              })}
              min="0"
              placeholder="Enter original price"
            />
          </div>

          <div className="form-group">
            <label>Stock</label>
            <input 
              type="number"
              value={product.stock}
              onChange={(e) => setProduct({...product, stock: Number(e.target.value)})}
              required
              min="0"
              placeholder="Enter stock quantity"
            />
          </div>

          <div className="form-group">
            <label>Status</label>
            <select 
              value={product.status}
              onChange={(e) => setProduct({...product, status: e.target.value})}
            >
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
          </div>

          <div className="dialog-actions">
            <button 
              type="button" 
              className="cancel-btn"
              onClick={onClose}
            >
              Cancel
            </button>
            <button 
              type="submit" 
              className="submit-btn"
            >
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ListedProductList;