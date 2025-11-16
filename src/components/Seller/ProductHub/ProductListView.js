

import React, { useState } from 'react';
import { Eye, PenSquare, Trash2, MoreVertical, Clock, CheckCircle, X } from 'lucide-react';

const ProductListView = () => {
  const [products, setProducts] = useState([
    {
      id: 'PRD657500350001',
      name: 'Premium T-Shirt',
      sku: 'TSH-001',
      price: '1998.00',
      stock: 150,
      status: 'active',
      category: 'Clothing',
      description: 'High-quality cotton t-shirt',
      createdDate: '17/2/2025',
      updatedDate: '18/2/2025',
      priority: 'high',
      variants: ['S', 'M', 'L', 'XL'],
      colors: ['Red', 'Blue', 'Black'],
      images: ['image1.jpg', 'image2.jpg']
    },
    {
      id: 'PRD657500350002',
      name: 'Denim Jeans',
      sku: 'DNJ-002',
      price: '2500.00',
      stock: 75,
      status: 'low_stock',
      category: 'Clothing',
      description: 'Classic denim jeans',
      createdDate: '16/2/2025',
      updatedDate: '17/2/2025',
      priority: 'medium',
      variants: ['30', '32', '34', '36'],
      colors: ['Blue', 'Black'],
      images: ['image3.jpg']
    }
  ]);

  const [filter, setFilter] = useState('All Products');
  const [showActions, setShowActions] = useState(null);
  const [notification, setNotification] = useState({ show: false, message: '', type: 'info' });
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  const showNotification = (message, type = 'info') => {
    setNotification({ show: true, message, type });
    setTimeout(() => setNotification({ show: false, message: '', type: 'info' }), 3000);
  };

  const handleViewProduct = (product) => {
    showNotification(`Viewing product ${product.name}`);
    window.location.href = `/product/view/${product.id}`;
  };

  const handleEditProduct = (product) => {
    setEditingProduct({ ...product });
    setEditModalOpen(true);
  };

  const handleDeleteProduct = (productId) => {
    showNotification('Deleting product...', 'warning');
    setProducts(products.filter(product => product.id !== productId));
  };

  const handleDuplicate = (product) => {
    const newProduct = {
      ...product,
      id: `PRD${Date.now()}`,
      name: `${product.name} (Copy)`,
      createdDate: new Date().toLocaleDateString(),
      updatedDate: new Date().toLocaleDateString()
    };
    setProducts([...products, newProduct]);
    showNotification('Product duplicated successfully!', 'success');
    setShowActions(null);
  };

  const handleUpdateStock = (productId) => {
    showNotification('Stock update modal would open here', 'info');
    setShowActions(null);
  };

  const handleToggleStatus = (productId) => {
    setProducts(products.map(product => 
      product.id === productId 
        ? { ...product, status: product.status === 'active' ? 'inactive' : 'active' }
        : product
    ));
    showNotification('Product status updated!', 'success');
    setShowActions(null);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setEditingProduct(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleArrayInputChange = (e, field) => {
    const values = e.target.value.split(',').map(item => item.trim());
    setEditingProduct(prev => ({
      ...prev,
      [field]: values
    }));
  };

  const handleSaveProduct = () => {
    setProducts(prevProducts =>
      prevProducts.map(product =>
        product.id === editingProduct.id ? editingProduct : product
      )
    );
    showNotification('Product updated successfully!', 'success');
    setEditModalOpen(false);
  };

  const getStatusClasses = (status) => {
    const classes = {
      active: 'bg-green-100 text-green-800',
      inactive: 'bg-gray-100 text-gray-800',
      low_stock: 'bg-yellow-100 text-yellow-800',
      out_of_stock: 'bg-red-100 text-red-800'
    };
    return `px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${classes[status] || 'bg-gray-100 text-gray-800'}`;
  };

  const EditModal = () => {
    if (!editModalOpen || !editingProduct) return null;

    return (
      <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
        <div className="relative top-20 mx-auto p-5 border w-full max-w-3xl shadow-lg rounded-md bg-white">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-xl font-bold text-gray-900">Edit Product</h3>
            <button 
              onClick={() => setEditModalOpen(false)} 
              className="text-gray-500 hover:text-gray-700 transition-colors duration-200"
            >
              <X size={24} />
            </button>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {/* Basic Information */}
            <div className="col-span-2 bg-gray-50 p-4 rounded-lg">
              <h4 className="text-lg font-semibold mb-3">Basic Information</h4>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">Product Name</label>
                  <input
                    type="text"
                    name="name"
                    value={editingProduct.name}
                    onChange={handleInputChange}
                    className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">SKU</label>
                  <input
                    type="text"
                    name="sku"
                    value={editingProduct.sku}
                    onChange={handleInputChange}
                    className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                  />
                </div>
              </div>
            </div>

            {/* Pricing and Stock */}
            <div className="col-span-1 bg-gray-50 p-4 rounded-lg">
              <h4 className="text-lg font-semibold mb-3">Pricing & Stock</h4>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">Price (₹)</label>
                  <input
                    type="number"
                    name="price"
                    value={editingProduct.price}
                    onChange={handleInputChange}
                    className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Stock</label>
                  <input
                    type="number"
                    name="stock"
                    value={editingProduct.stock}
                    onChange={handleInputChange}
                    className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                  />
                </div>
              </div>
            </div>

            {/* Status and Category */}
            <div className="col-span-1 bg-gray-50 p-4 rounded-lg">
              <h4 className="text-lg font-semibold mb-3">Status & Category</h4>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">Status</label>
                  <select
                    name="status"
                    value={editingProduct.status}
                    onChange={handleInputChange}
                    className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                  >
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                    <option value="low_stock">Low Stock</option>
                    <option value="out_of_stock">Out of Stock</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Category</label>
                  <input
                    type="text"
                    name="category"
                    value={editingProduct.category}
                    onChange={handleInputChange}
                    className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                  />
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="col-span-2 bg-gray-50 p-4 rounded-lg">
              <h4 className="text-lg font-semibold mb-3">Description</h4>
              <textarea
                name="description"
                value={editingProduct.description}
                onChange={handleInputChange}
                rows="4"
                className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
              />
            </div>

            {/* Variants and Colors */}
            <div className="col-span-2 bg-gray-50 p-4 rounded-lg">
              <h4 className="text-lg font-semibold mb-3">Variants & Colors</h4>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">Variants (comma-separated)</label>
                  <input
                    type="text"
                    value={editingProduct.variants.join(', ')}
                    onChange={(e) => handleArrayInputChange(e, 'variants')}
                    className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Colors (comma-separated)</label>
                  <input
                    type="text"
                    value={editingProduct.colors.join(', ')}
                    onChange={(e) => handleArrayInputChange(e, 'colors')}
                    className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 flex justify-end space-x-3">
            <button
              onClick={() => setEditModalOpen(false)}
              className="px-4 py-2 bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200 transition-colors duration-200"
            >
              Cancel
            </button>
            <button
              onClick={handleSaveProduct}
              className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-colors duration-200"
            >
              Save Changes
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="w-full max-w-7xl mx-auto p-6">
      {notification.show && (
        <div className={`fixed top-4 right-4 px-4 py-2 rounded-lg shadow-lg transition-opacity duration-300 z-50 ${
          {
            info: 'bg-blue-500 text-white',
            success: 'bg-green-500 text-white',
            warning: 'bg-yellow-500 text-white',
            error: 'bg-red-500 text-white'
          }[notification.type]
        }`}>
          {notification.message}
        </div>
      )}

      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Product Management</h1>
        <div className="flex gap-4">
          <select 
            className="px-4 py-2 border rounded-md bg-white text-gray-700 cursor-pointer hover:border-blue-500 focus:outline-none focus:border-blue-500"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option>All Products</option>
            <option>Active</option>
            <option>Inactive</option>
            <option>Low Stock</option>
            <option>Out of Stock</option>
          </select>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Product ID</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Product Info</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Variants</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Price</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Stock</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Category</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Dates</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {products.map((product) => (
              <tr key={product.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="text-sm font-medium text-gray-900">{product.id}</span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-medium text-gray-900">{product.name}</div>
                  <div className="text-sm text-gray-500">SKU: {product.sku}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="text-sm text-gray-900">{product.variants} variants</span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="text-sm text-gray-900">{product.price}</span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="text-sm text-gray-900">{product.stock} units</span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={getStatusClasses(product.status)}>
                    {product.status.replace('_', ' ')}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="text-sm text-gray-900">{product.category}</span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-900">
                    <div className="flex items-center gap-1 mb-1">
                      <Clock size={14} className="text-gray-400" />
                      <span>Created: {product.createdDate}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <CheckCircle size={14} className="text-gray-400" />
                      <span>Updated: {product.updatedDate}</span>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap relative">
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => handleViewProduct(product)}
                      className="text-blue-600 hover:text-blue-900 p-1 rounded-full hover:bg-blue-100 transition-colors duration-200"
                      title="View Product"
                    >
                      <Eye size={18} />
                    </button>
                    <button
                      onClick={() => handleEditProduct(product)}
                      className="text-blue-600 hover:text-blue-900 p-1 rounded-full hover:bg-blue-100 transition-colors duration-200"
                      title="Edit Product"
                    >
                      <PenSquare size={18} />
                    </button>
                    <button
                      onClick={() => handleDeleteProduct(product.id)}
                      className="text-red-600 hover:text-red-900 p-1 rounded-full hover:bg-red-100 transition-colors duration-200"
                      title="Delete Product"
                    >
                      <Trash2 size={18} />
                    </button>
                    <button
                      onClick={() => setShowActions(showActions === product.id ? null : product.id)}
                      className="text-gray-400 hover:text-gray-600 p-1 rounded-full hover:bg-gray-100 transition-colors duration-200"
                      title="More Actions"
                    >
                      <MoreVertical size={18} />
                    </button>
                  </div>
                  
                  {showActions === product.id && (
                    <div className="absolute right-0 mt-2 w-48 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 z-10">
                      <div className="py-1">
                        <button 
                          onClick={() => handleDuplicate(product)}
                          className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors duration-200"
                        >
                          Duplicate Product
                        </button>
                        <button 
                          onClick={() => handleUpdateStock(product.id)}
                          className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors duration-200"
                        >
                          Update Stock
                        </button>
                        <button 
                          onClick={() => handleToggleStatus(product.id)}
                          className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors duration-200"
                        >
                          Toggle Status
                        </button>
                      </div>
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ProductListView;