import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import Navbar from '../Navbar/Navbar';
import Footer from '../Footer/Footer';
import './SubcategoryPage.css';

const SubcategoryPage = () => {
  const { categorySlug, subcategorySlug } = useParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [animated, setAnimated] = useState(false);
  const [filters, setFilters] = useState({
    priceRange: [0, 10000],
    sortBy: 'popularity',
    filterVisible: false
  });
  const [subcategoryInfo, setSubcategoryInfo] = useState(null);

  // Category data mapping
  const categoryData = {
    'womens-fashion': {
      name: "Women's Fashion",
      color: "#676ed7",
      subcategories: {
        'tops-tees': {
          name: "Tops & Tees",
          banner: "/banners/womens-tops-banner.jpg",
          description: "Find the perfect top for any occasion - from casual tees to elegant blouses."
        },
        'dresses': {
          name: "Dresses",
          banner: "/banners/womens-dresses-banner.jpg",
          description: "Explore our collection of stunning dresses for every occasion."
        },
        'jeans': {
          name: "Jeans",
          banner: "/banners/womens-jeans-banner.jpg",
          description: "Stylish and comfortable jeans to complete your everyday look."
        }
      }
    },
    'mens-fashion': {
      name: "Men's Fashion",
      color: "#676ed7",
      subcategories: {
        'shirts': {
          name: "Shirts",
          banner: "/banners/mens-shirts-banner.jpg",
          description: "Classic and contemporary shirts for work and casual occasions."
        },
        't-shirts': {
          name: "T-shirts",
          banner: "/banners/mens-tshirts-banner.jpg",
          description: "Comfortable tees in various styles, colors and designs."
        }
      }
    },
    'kids-wear': {
      name: "Kids Wear",
      color: "#676ed7",
      subcategories: {
        'boys-clothing': {
          name: "Boys Clothing",
          banner: "/banners/boys-clothing-banner.jpg",
          description: "Durable and stylish clothing for active boys of all ages."
        },
        'girls-clothing': {
          name: "Girls Clothing",
          banner: "/banners/girls-clothing-banner.jpg",
          description: "Beautiful and comfortable outfits for girls of all ages."
        }
      }
    }
  };

  // Add default subcategory info for other categories
  const defaultCategoryColors = {
    'home-kitchen': "#676ed7",
    'furniture': "#676ed7",
    'beauty': "#676ed7"
  };

  useEffect(() => {
    // Reset animation state when category/subcategory changes
    setAnimated(false);
    window.scrollTo(0, 0);
    
    // Trigger animation after a small delay
    setTimeout(() => {
      setAnimated(true);
    }, 100);
    
    // Set subcategory info
    const catInfo = categoryData[categorySlug] || { 
      name: formatName(categorySlug),
      color: defaultCategoryColors[categorySlug] || "#676ed7",
      subcategories: {}
    };
    
    setSubcategoryInfo({
      categoryName: catInfo.name,
      categoryColor: catInfo.color,
      name: catInfo.subcategories[subcategorySlug]?.name || formatName(subcategorySlug),
      banner: catInfo.subcategories[subcategorySlug]?.banner || "/banners/default-subcategory-banner.jpg",
      description: catInfo.subcategories[subcategorySlug]?.description || 
        `Explore our collection of ${formatName(subcategorySlug)} products.`
    });

    const fetchProducts = async () => {
      setLoading(true);
      try {
        // Replace with your actual API endpoint
        const response = await fetch(
          `https://e-commerce-node-js-apis.onrender.com/product/all?category=${categorySlug}&subcategory=${subcategorySlug}`
        );
        
        if (!response.ok) {
          throw new Error('Failed to fetch products');
        }
        
        const data = await response.json();
        setProducts(data.products || []);
        setError(null);
      } catch (err) {
        setError(err.message);
        setProducts([]);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [categorySlug, subcategorySlug]);

  // Helper function to format slug names
  const formatName = (slug) => {
    return slug
      .split('-')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  };

  // Mock data for demonstration
  const mockProducts = [
    {
      _id: '1',
      name: 'Premium Cotton T-Shirt',
      slug: 'premium-cotton-t-shirt',
      price: 599,
      discountPercentage: 10,
      images: ['/images/products/tshirt1.jpg'],
      rating: 4.5,
      inStock: true,
      isNew: true,
      tags: ['Cotton', 'Summer']
    },
    {
      _id: '2',
      name: 'Slim Fit Jeans',
      slug: 'slim-fit-jeans',
      price: 1299,
      discountPercentage: 15,
      images: ['/images/products/jeans1.jpg'],
      rating: 4.2,
      inStock: true,
      isNew: false,
      tags: ['Denim', 'Slim Fit']
    },
    {
      _id: '3',
      name: 'Formal Shirt',
      slug: 'formal-shirt',
      price: 899,
      discountPercentage: 0,
      images: ['/images/products/shirt1.jpg'],
      rating: 4.0,
      inStock: true,
      isNew: false,
      tags: ['Formal', 'Cotton']
    },
    {
      _id: '4',
      name: 'Running Shoes',
      slug: 'running-shoes',
      price: 2499,
      discountPercentage: 20,
      images: ['/images/products/shoes1.jpg'],
      rating: 4.7,
      inStock: false,
      isNew: true,
      tags: ['Sports', 'Running']
    },
    {
      _id: '5',
      name: 'Classic Watch',
      slug: 'classic-watch',
      price: 3999,
      discountPercentage: 5,
      images: ['/images/products/watch1.jpg'],
      rating: 4.9,
      inStock: true,
      isNew: false,
      tags: ['Accessories', 'Premium']
    },
    {
      _id: '6',
      name: 'Casual Backpack',
      slug: 'casual-backpack',
      price: 1499,
      discountPercentage: 0,
      images: ['/images/products/backpack1.jpg'],
      rating: 4.3,
      inStock: true,
      isNew: true,
      tags: ['Bags', 'Travel']
    },
    {
      _id: '7',
      name: 'Summer Shorts',
      slug: 'summer-shorts',
      price: 799,
      discountPercentage: 12,
      images: ['/images/products/shorts1.jpg'],
      rating: 4.1,
      inStock: true,
      isNew: false,
      tags: ['Summer', 'Casual']
    },
    {
      _id: '8',
      name: 'Sunglasses',
      slug: 'sunglasses',
      price: 1299,
      discountPercentage: 8,
      images: ['/images/products/sunglasses1.jpg'],
      rating: 4.6,
      inStock: true,
      isNew: true,
      tags: ['Accessories', 'Summer']
    }
  ];

  // Use mock data if products array is empty (for demonstration purposes)
  const displayProducts = products.length > 0 ? products : mockProducts;

  const calculateDiscountedPrice = (price, discountPercentage) => {
    return Math.round(price - (price * discountPercentage / 100));
  };

  const toggleFilters = () => {
    setFilters({
      ...filters,
      filterVisible: !filters.filterVisible
    });
  };

  // Sort products function
  const sortProducts = (products, sortBy) => {
    const sortedProducts = [...products];
    
    switch(sortBy) {
      case 'price-low-high':
        return sortedProducts.sort((a, b) => {
          const priceA = calculateDiscountedPrice(a.price, a.discountPercentage);
          const priceB = calculateDiscountedPrice(b.price, b.discountPercentage);
          return priceA - priceB;
        });
      case 'price-high-low':
        return sortedProducts.sort((a, b) => {
          const priceA = calculateDiscountedPrice(a.price, a.discountPercentage);
          const priceB = calculateDiscountedPrice(b.price, b.discountPercentage);
          return priceB - priceA;
        });
      case 'newest':
        return sortedProducts.sort((a, b) => (a.isNew === b.isNew) ? 0 : a.isNew ? -1 : 1);
      case 'rating':
        return sortedProducts.sort((a, b) => b.rating - a.rating);
      default: // popularity
        return sortedProducts;
    }
  };

  const sortedProducts = sortProducts(displayProducts, filters.sortBy);

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Finding the best products for you...</p>
      </div>
    );
  }

  if (error && !subcategoryInfo) {
    return <div className="error-container">Error: {error}</div>;
  }

  return (
    <>
      <Navbar />
      <div className="enhanced-subcategory-page">
      {subcategoryInfo && (
        <div 
          className="subcategory-banner"
          style={{ 
            backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url(${subcategoryInfo.banner})` 
          }}
        >
          <div className={`banner-content ${animated ? 'animated' : ''}`}>
            <div className="breadcrumbs">
              <Link to="/">Home</Link> &gt; 
              <Link to={`/category/${categorySlug}`}>{subcategoryInfo.categoryName}</Link> &gt; 
              <span>{subcategoryInfo.name}</span>
            </div>
            <h1>{subcategoryInfo.name}</h1>
            <p>{subcategoryInfo.description}</p>
          </div>
        </div>
      )}

      <div className="subcategory-content">
        <div className={`filter-toggle ${filters.filterVisible ? 'active' : ''}`} onClick={toggleFilters}>
          <i className="fas fa-filter"></i> Filters
        </div>
        
        <div className="products-container">
          <aside className={`filters-sidebar ${filters.filterVisible ? 'visible' : ''}`} style={{ borderColor: subcategoryInfo?.categoryColor }}>
            <div className="filter-header">
              <h3>Filters</h3>
              <button className="close-filters" onClick={toggleFilters}>×</button>
            </div>
            
            <div className="filter-section">
              <h4>Price Range</h4>
              <div className="price-slider">
                <input 
                  type="range" 
                  min="0" 
                  max="10000" 
                  step="100" 
                  className="range-slider"
                  style={{ 
                    '--range-color': subcategoryInfo?.categoryColor || '#676ed7'
                  }}
                />
                <div className="price-inputs">
                  <input type="number" placeholder="Min" min="0" />
                  <span>to</span>
                  <input type="number" placeholder="Max" min="0" />
                  <button 
                    className="apply-btn"
                    style={{ backgroundColor: subcategoryInfo?.categoryColor }}
                  >Apply</button>
                </div>
              </div>
            </div>
            
            <div className="filter-section">
              <h4>Sort By</h4>
              <select 
                value={filters.sortBy}
                onChange={(e) => setFilters({...filters, sortBy: e.target.value})}
                style={{ borderColor: subcategoryInfo?.categoryColor }}
              >
                <option value="popularity">Popularity</option>
                <option value="price-low-high">Price: Low to High</option>
                <option value="price-high-low">Price: High to Low</option>
                <option value="newest">Newest First</option>
                <option value="rating">Highest Rated</option>
              </select>
            </div>
            
            <div className="filter-section">
              <h4>Customer Ratings</h4>
              <div className="rating-options">
                {[4, 3, 2, 1].map(rating => (
                  <label key={rating} className="rating-option">
                    <input type="checkbox" />
                    <span className="rating-text">
                      {rating}★ & above
                    </span>
                  </label>
                ))}
              </div>
            </div>
            
            <div className="filter-section">
              <h4>Availability</h4>
              <label className="checkbox-option">
                <input type="checkbox" />
                <span>Include Out of Stock</span>
              </label>
            </div>
          </aside>
          
          <main className="products-main">
            {sortedProducts.length === 0 ? (
              <div className="no-products">
                <i className="fas fa-search"></i>
                <h3>No products found</h3>
                <p>Try changing your filters or check back later for new arrivals.</p>
              </div>
            ) : (
              <div className={`products-grid ${animated ? 'animated' : ''}`}>
                {sortedProducts.map((product, index) => (
                  <Link 
                    to={`/category/${categorySlug}/${subcategorySlug}/${product.slug}`} 
                    key={product._id} 
                    className="product-card"
                    style={{ animationDelay: `${0.05 * index}s` }}
                  >
                    <div className="product-image">
                      {product.images && product.images.length > 0 ? (
                        <img src={product.images[0]} alt={product.name} />
                      ) : (
                        <div className="placeholder-image"></div>
                      )}
                      
                      {!product.inStock && (
                        <span className="out-of-stock">Out of Stock</span>
                      )}
                      
                      {product.discountPercentage > 0 && (
                        <span 
                          className="discount-tag"
                          style={{ backgroundColor: subcategoryInfo?.categoryColor }}
                        >
                          {product.discountPercentage}% OFF
                        </span>
                      )}
                      
                      {product.isNew && (
                        <span className="new-tag">NEW</span>
                      )}
                    </div>
                    
                    <div className="product-info">
                      <h3>{product.name}</h3>
                      
                      <div className="product-price">
                        {product.discountPercentage > 0 ? (
                          <>
                            <span 
                              className="discounted-price"
                              style={{ color: subcategoryInfo?.categoryColor }}
                            >
                              ₹{calculateDiscountedPrice(product.price, product.discountPercentage)}
                            </span>
                            <span className="original-price">₹{product.price}</span>
                          </>
                        ) : (
                          <span 
                            className="regular-price"
                            style={{ color: subcategoryInfo?.categoryColor }}
                          >
                            ₹{product.price}
                          </span>
                        )}
                      </div>
                      
                      {product.rating && (
                        <div className="rating">
                          <span className="stars">{product.rating}★</span>
                        </div>
                      )}
                      
                      {product.tags && product.tags.length > 0 && (
                        <div className="product-tags">
                          {product.tags.map((tag, i) => (
                            <span key={i} className="tag">{tag}</span>
                          ))}
                        </div>
                      )}
                      
                      <button 
                        className="add-to-cart-btn"
                        disabled={!product.inStock}
                        style={{ 
                          backgroundColor: product.inStock ? subcategoryInfo?.categoryColor : '#ccc'
                        }}
                      >
                        {product.inStock ? 'Add to Cart' : 'Out of Stock'}
                      </button>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </main>
        </div>
      </div>
      
      <div className="related-categories">
        <h2>You might also like</h2>
        <div className="related-links">
          {['tops-tees', 'dresses', 'jeans', 'footwear', 'accessories']
            .filter(slug => slug !== subcategorySlug)
            .slice(0, 4)
            .map((slug, index) => (
              <Link 
                key={index} 
                to={`/category/${categorySlug}/${slug}`}
                className="related-link"
                style={{ backgroundColor: `${subcategoryInfo?.categoryColor}11` }}
              >
                {formatName(slug)}
                <i className="fas fa-chevron-right"></i>
              </Link>
            ))
          }
        </div>
      </div>
    </div>
      <Footer />
    </>
  );
};

export default SubcategoryPage;