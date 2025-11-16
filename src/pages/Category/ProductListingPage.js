// import React, { useState, useEffect } from 'react';
// import { useParams, useNavigate } from 'react-router-dom';
// import Footer from '../../components/Footer/Footer';
// import Navbar from '../../components/Navbar/Navbar';
// import mockProducts from "../../data/mockProducts";

// const ProductListingPage = () => {
//   const { categorySlug } = useParams();
//   const navigate = useNavigate();
//   const [products, setProducts] = useState([]);
//   const [filteredProducts, setFilteredProducts] = useState([]);
//   const [sortBy, setSortBy] = useState('featured');
//   const [selectedPriceRanges, setSelectedPriceRanges] = useState([]);
//   const [selectedDiscounts, setSelectedDiscounts] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   const API_BASE_URL = process.env.REACT_APP_API_BASE_URL; // Access environment variable

//   useEffect(() => {
//     const fetchProducts = async () => {
//       setLoading(true);
//       try {
//         const response = await fetch(`${API_BASE_URL}/product/all?category=${categorySlug}`);
//         if (!response.ok) throw new Error('Failed to fetch products');
        
//         const data = await response.json();
//         setProducts(data.products || []); 
//         setFilteredProducts(data.products || []);
//       } catch (error) {
//         console.error('Error fetching products:', error);
//         setError(error.message);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchProducts();
//   }, [categorySlug]);

//   useEffect(() => {
//     let result = [...products];

//     if (selectedPriceRanges.length > 0) {
//       result = result.filter(product =>
//         selectedPriceRanges.some(range => {
//           if (range === '2000+') return product.price >= 2000;
//           const [min, max] = range.split('-').map(Number);
//           return product.price >= min && product.price <= max;
//         })
//       );
//     }

//     if (selectedDiscounts.length > 0) {
//       result = result.filter(product => {
//         const productDiscount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);
//         return selectedDiscounts.some(discount => productDiscount >= discount);
//       });
//     }

//     result.sort((a, b) => {
//       switch (sortBy) {
//         case 'price-low': return a.price - b.price;
//         case 'price-high': return b.price - a.price;
//         case 'rating': return b.rating - a.rating;
//         case 'newest': return b.id - a.id;
//         default: return 0;
//       }
//     });

//     setFilteredProducts(result);
//   }, [products, selectedPriceRanges, selectedDiscounts, sortBy]);

//   return (
//     <div className="product-listing-page">
//       <Navbar />
//       <div className="product-grid">
//         {loading ? (
//           <p>Loading products...</p>
//         ) : error ? (
//           <p className="error-message">{error}</p>
//         ) : filteredProducts.length > 0 ? (
//           filteredProducts.map(product => (
//             <div key={product._id} className="product-card" onClick={() => navigate(`/product/${product._id}`)}>
//               <div className="product-image">
//                 <img src={product.image} alt={product.title} />
//                 {product.discount && <span className="discount-tag">-{product.discount}%</span>}
//               </div>
//               <div className="product-info">
//                 <h3 className="product-title">{product.title}</h3>
//                 <span className="current-price">₹{product.price}</span>
//                 {product.originalPrice && <span className="original-price">₹{product.originalPrice}</span>}
//               </div>
//             </div>
//           ))
//         ) : (
//           <p>No products found.</p>
//         )}
//       </div>
//       <Footer />
//     </div>
//   );
// };

// export default ProductListingPage;


import React, { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import mockProducts from "../../data/mockProducts";
import { categories } from "../../data/categories";
import "./ProductListingPage.css";

const ProductListing = () => {
  const { categorySlug, subcategorySlug, itemSlug } = useParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("");
  const [sort, setSort] = useState("featured");
  const [pageTitle, setPageTitle] = useState("");

  useEffect(() => {
    // Simulate loading data from an API
    const loadProducts = () => {
      setLoading(true);
      
      // In a real application, you would fetch products based on the category parameters
      setTimeout(() => {
        let filteredProducts = [...mockProducts];
        
        // Filter by category, subcategory, and item type based on URL parameters
        if (categorySlug) {
          filteredProducts = filteredProducts.filter(
            product => product.categorySlug === categorySlug
          );
          
          if (subcategorySlug) {
            filteredProducts = filteredProducts.filter(
              product => product.subcategorySlug === subcategorySlug
            );
            
            if (itemSlug) {
              filteredProducts = filteredProducts.filter(
                product => product.itemSlug === itemSlug
              );
            }
          }
        }
        
        // Set page title based on the navigation level
        let title = "All Products";
        
        if (categorySlug && categories[categorySlug]) {
          title = categories[categorySlug].title;
          
          if (subcategorySlug) {
            const subcategory = categories[categorySlug].subcategories.find(
              sub => sub.slug === subcategorySlug
            );
            
            if (subcategory) {
              title = subcategory.title;
              
              if (itemSlug) {
                const item = subcategory.items.find(i => i.slug === itemSlug);
                if (item) {
                  title = item.name;
                }
              }
            }
          }
        }
        
        setPageTitle(title);
        setProducts(filteredProducts);
        setLoading(false);
      }, 600);
    };

    loadProducts();
  }, [categorySlug, subcategorySlug, itemSlug]);

  const handleFilterChange = (e) => {
    setFilter(e.target.value.toLowerCase());
  };

  const handleSortChange = (e) => {
    setSort(e.target.value);
  };

  // Apply text filtering
  let displayProducts = products.filter((product) => 
    product.name.toLowerCase().includes(filter) ||
    product.description?.toLowerCase().includes(filter) ||
    product.brand?.toLowerCase().includes(filter)
  );

  // Apply sorting
  if (sort === "price-low-high") {
    displayProducts = [...displayProducts].sort((a, b) => a.price - b.price);
  } else if (sort === "price-high-low") {
    displayProducts = [...displayProducts].sort((a, b) => b.price - a.price);
  } else if (sort === "rating") {
    displayProducts = [...displayProducts].sort((a, b) => b.rating - a.rating);
  }
  // For 'featured', use the default order

  // Generate breadcrumb navigation links
  const renderBreadcrumbs = () => {
    return (
      <div className="breadcrumbs">
        <Link to="/">Home</Link>
        
        {categorySlug && categories[categorySlug] && (
          <>
            <span> / </span>
            <Link to={`/category/${categorySlug}`}>{categories[categorySlug].title}</Link>
          </>
        )}
        
        {subcategorySlug && categorySlug && categories[categorySlug] && (
          <>
            <span> / </span>
            {(() => {
              const subcategory = categories[categorySlug].subcategories.find(
                sub => sub.slug === subcategorySlug
              );
              return subcategory ? (
                <Link to={`/category/${categorySlug}/${subcategorySlug}`}>
                  {subcategory.title}
                </Link>
              ) : subcategorySlug;
            })()}
          </>
        )}
        
        {itemSlug && subcategorySlug && categorySlug && categories[categorySlug] && (
          <>
            <span> / </span>
            {(() => {
              const subcategory = categories[categorySlug].subcategories.find(
                sub => sub.slug === subcategorySlug
              );
              if (subcategory) {
                const item = subcategory.items.find(i => i.slug === itemSlug);
                return item ? item.name : itemSlug;
              }
              return itemSlug;
            })()}
          </>
        )}
      </div>
    );
  };

  return (
    <div className="product-listing-container">
      {renderBreadcrumbs()}
      
      <h2 className="product-listing-title">{pageTitle}</h2>
      
      <div className="product-filters">
        <div className="search-filter">
          <input
            type="text"
            placeholder="Search products..."
            value={filter}
            onChange={handleFilterChange}
            className="filter-input"
          />
        </div>
        
        <div className="sort-filter">
          <label htmlFor="sort-select">Sort by:</label>
          <select 
            id="sort-select" 
            value={sort} 
            onChange={handleSortChange}
            className="sort-select"
          >
            <option value="featured">Featured</option>
            <option value="price-low-high">Price: Low to High</option>
            <option value="price-high-low">Price: High to Low</option>
            <option value="rating">Customer Rating</option>
          </select>
        </div>
      </div>
      
      {loading ? (
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p>Loading products...</p>
        </div>
      ) : displayProducts.length === 0 ? (
        <div className="no-results">
          <p>No products found {filter ? `matching "${filter}"` : `in this category`}</p>
          <p>Try adjusting your search or browse our other categories.</p>
        </div>
      ) : (
        <div className="product-list">
          {displayProducts.map((product) => (
            <div key={product.id} className="product-card">
              <div className="product-image-container">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="product-image"
                />
                {!product.inStock && (
                  <div className="out-of-stock-overlay">Out of Stock</div>
                )}
              </div>
              <div className="product-info">
                <div className="product-brand">{product.brand}</div>
                <h3 className="product-name">{product.name}</h3>
                <div className="product-rating">
                  <span className="rating-value">{product.rating} ★</span>
                </div>
                <p className="product-price">₹{product.price}</p>
                <Link 
                  to={`/product/${product.id}`} 
                  className={`view-details-btn ${!product.inStock ? 'disabled' : ''}`}
                >
                  {product.inStock ? 'View Details' : 'Out of Stock'}
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
      
      {/* Product count indicator */}
      {!loading && displayProducts.length > 0 && (
        <div className="product-count">
          Showing {displayProducts.length} of {products.length} products
        </div>
      )}
    </div>
  );
};

export default ProductListing;