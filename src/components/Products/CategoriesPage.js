import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import Navbar from '../Navbar/Navbar';
import Footer from '../Footer/Footer';
import './CategoryPage.css';

const CategoryPage = () => {
  const { categorySlug } = useParams();
  const [subcategories, setSubcategories] = useState([]);
  const [categoryInfo, setCategoryInfo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [animated, setAnimated] = useState(false);

  // Map slug to category info (for display purposes)
  const categoryData = {
    'womens-fashion': {
      name: "Women's Fashion",
      bannerImage: "/banners/womens-fashion-banner.jpg",
      highlightColor: "#ff6b6b",
      tagline: "Elegance for Every Occasion",
      description: "Discover the latest trends in women's fashion - from casual wear to evening elegance.",
      illustration: "/illustrations/women-fashion.svg"
    },
    'mens-fashion': {
      name: "Men's Fashion",
      bannerImage: "/banners/mens-fashion-banner.jpg",
      highlightColor: "#3498db",
      tagline: "Style Redefined",
      description: "Explore contemporary men's fashion with quality fabrics and timeless designs.",
      illustration: "/illustrations/men-fashion.svg"
    },
    'kids-wear': {
      name: "Kids Wear",
      bannerImage: "/banners/kids-wear-banner.jpg",
      highlightColor: "#f1c40f",
      tagline: "Playful & Practical",
      description: "Cute, comfortable, and durable clothing for your little ones.",
      illustration: "/illustrations/kids-wear.svg"
    },
    'home-kitchen': {
      name: "Home & Kitchen",
      bannerImage: "/banners/home-kitchen-banner.jpg",
      highlightColor: "#27ae60",
      tagline: "Transform Your Space",
      description: "Elevate your home with our curated collection of kitchen essentials and home decor.",
      illustration: "/illustrations/home-kitchen.svg"
    },
    'furniture': {
      name: "Furniture",
      bannerImage: "/banners/furniture-banner.jpg",
      highlightColor: "#8e44ad",
      tagline: "Comfort Meets Style",
      description: "Beautifully crafted furniture to create spaces you'll love to live in.",
      illustration: "/illustrations/furniture.svg"
    },
    'beauty': {
      name: "Beauty",
      bannerImage: "/banners/beauty-banner.jpg",
      highlightColor: "#e84393",
      tagline: "Reveal Your Radiance",
      description: "Premium beauty products for your skincare and makeup routine.",
      illustration: "/illustrations/beauty.svg"
    }
  };

  useEffect(() => {
    // Trigger animation after component mounts
    setAnimated(true);
    
    const fetchSubcategories = async () => {
      setLoading(true);
      try {
        // Replace with your actual API endpoint
        const response = await fetch(`https://e-commerce-node-js-apis.onrender.com/product/subcategories?category=${categorySlug}`);
        
        if (!response.ok) {
          throw new Error('Failed to fetch subcategories');
        }
        
        const data = await response.json();
        
        // Assuming API returns an array of subcategories
        setSubcategories(data.subcategories || []);
        setCategoryInfo(categoryData[categorySlug] || {
          name: categorySlug.replace(/-/g, ' '),
          highlightColor: "#ff6b6b"
        });
        
        setError(null);
      } catch (err) {
        setError(err.message);
        setSubcategories([]);
        // Still set category info even if API fails
        setCategoryInfo(categoryData[categorySlug] || {
          name: categorySlug.replace(/-/g, ' '),
          highlightColor: "#ff6b6b"
        });
      } finally {
        setLoading(false);
      }
    };

    fetchSubcategories();
  }, [categorySlug]);

  // Mock data in case the API isn't working
  const mockSubcategories = {
    'womens-fashion': [
      { id: 1, name: "Tops & Tees", slug: "tops-tees", offerText: "Buy 2 Get 1 Free", image: "/subcategories/womens/tops.jpg" },
      { id: 2, name: "Dresses", slug: "dresses", offerText: "Up to 40% Off", image: "/subcategories/womens/dresses.jpg" },
      { id: 3, name: "Jeans", slug: "jeans", offerText: "Starting at ₹799", image: "/subcategories/womens/jeans.jpg" },
      { id: 4, name: "Footwear", slug: "footwear", offerText: "Min 20% Off", image: "/subcategories/womens/footwear.jpg" },
      { id: 5, name: "Accessories", slug: "accessories", offerText: "Under ₹499", image: "/subcategories/womens/accessories.jpg" },
      { id: 6, name: "Ethnic Wear", slug: "ethnic-wear", offerText: "New Collection", image: "/subcategories/womens/ethnic.jpg" }
    ],
    'mens-fashion': [
      { id: 1, name: "Shirts", slug: "shirts", offerText: "Min 30% Off", image: "/subcategories/mens/shirts.jpg" },
      { id: 2, name: "T-shirts", slug: "t-shirts", offerText: "Buy 3 at ₹999", image: "/subcategories/mens/tshirts.jpg" },
      { id: 3, name: "Jeans & Trousers", slug: "jeans-trousers", offerText: "From ₹599", image: "/subcategories/mens/jeans.jpg" },
      { id: 4, name: "Footwear", slug: "footwear", offerText: "Up to 50% Off", image: "/subcategories/mens/footwear.jpg" },
      { id: 5, name: "Watches", slug: "watches", offerText: "New Arrivals", image: "/subcategories/mens/watches.jpg" },
      { id: 6, name: "Formal Wear", slug: "formal-wear", offerText: "Premium Collection", image: "/subcategories/mens/formal.jpg" }
    ],
    'kids-wear': [
      { id: 1, name: "Boys Clothing", slug: "boys-clothing", offerText: "30% Off", image: "/subcategories/kids/boys.jpg" },
      { id: 2, name: "Girls Clothing", slug: "girls-clothing", offerText: "New Arrivals", image: "/subcategories/kids/girls.jpg" },
      { id: 3, name: "Infant Wear", slug: "infant-wear", offerText: "Soft & Safe", image: "/subcategories/kids/infant.jpg" },
      { id: 4, name: "Kids Footwear", slug: "kids-footwear", offerText: "Buy 1 Get 1", image: "/subcategories/kids/footwear.jpg" }
    ],
    'home-kitchen': [
      { id: 1, name: "Cookware", slug: "cookware", offerText: "Premium Quality", image: "/subcategories/home/cookware.jpg" },
      { id: 2, name: "Kitchen Appliances", slug: "kitchen-appliances", offerText: "20% Off", image: "/subcategories/home/appliances.jpg" },
      { id: 3, name: "Dining & Serving", slug: "dining-serving", offerText: "New Collection", image: "/subcategories/home/dining.jpg" },
      { id: 4, name: "Home Decor", slug: "home-decor", offerText: "Handcrafted", image: "/subcategories/home/decor.jpg" },
      { id: 5, name: "Storage Solutions", slug: "storage-solutions", offerText: "Space Savers", image: "/subcategories/home/storage.jpg" }
    ],
    'furniture': [
      { id: 1, name: "Living Room", slug: "living-room", offerText: "Designer Pieces", image: "/subcategories/furniture/living.jpg" },
      { id: 2, name: "Bedroom", slug: "bedroom", offerText: "Comfort Collection", image: "/subcategories/furniture/bedroom.jpg" },
      { id: 3, name: "Office Furniture", slug: "office-furniture", offerText: "Work From Home", image: "/subcategories/furniture/office.jpg" },
      { id: 4, name: "Outdoor", slug: "outdoor", offerText: "Weather Resistant", image: "/subcategories/furniture/outdoor.jpg" }
    ],
    'beauty': [
      { id: 1, name: "Skincare", slug: "skincare", offerText: "Dermatologist Recommended", image: "/subcategories/beauty/skincare.jpg" },
      { id: 2, name: "Makeup", slug: "makeup", offerText: "New Arrivals", image: "/subcategories/beauty/makeup.jpg" },
      { id: 3, name: "Haircare", slug: "haircare", offerText: "Professional Products", image: "/subcategories/beauty/haircare.jpg" },
      { id: 4, name: "Fragrances", slug: "fragrances", offerText: "Luxury Collection", image: "/subcategories/beauty/fragrances.jpg" },
      { id: 5, name: "Men's Grooming", slug: "mens-grooming", offerText: "Essential Kits", image: "/subcategories/beauty/grooming.jpg" }
    ]
  };

  // Use mock data if subcategories array is empty (for demonstration purposes)
  const displaySubcategories = subcategories.length > 0 ? 
    subcategories : 
    (mockSubcategories[categorySlug] || []);

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Discovering amazing products for you...</p>
      </div>
    );
  }

  if (error && !categoryInfo) {
    return <div className="error-container">Error: {error}</div>;
  }

  return (
    <>
      <Navbar />
      <div className="enhanced-category-page">
      {categoryInfo && (
        <div 
          className="category-hero"
          style={{ 
            backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url(${categoryInfo.bannerImage || '/banners/default-banner.jpg'})` 
          }}
        >
          <div className={`hero-content ${animated ? 'animated' : ''}`}>
            <h1>{categoryInfo.name}</h1>
            <div className="hero-tagline">{categoryInfo.tagline || "Explore Our Collection"}</div>
            <p className="hero-description">{categoryInfo.description || "Find the perfect products that match your style and needs."}</p>
            <div className="hero-cta">
              <button className="shop-now-btn">Shop Now</button>
              <button className="view-offers-btn">View Offers</button>
            </div>
          </div>
        </div>
      )}

      <div className="category-featured">
        <div className="featured-text">
          <h2 className="section-title">Featured Categories</h2>
          <p>Explore our selection of carefully curated subcategories designed to meet your needs.</p>
        </div>
        
        {categoryInfo && categoryInfo.illustration && (
          <div className={`featured-illustration ${animated ? 'animated' : ''}`}>
            <img 
              src={categoryInfo.illustration} 
              alt={`${categoryInfo.name} illustration`} 
            />
          </div>
        )}
      </div>

      <div className={`subcategories-wrapper ${animated ? 'animated' : ''}`}>
        <div className="subcategories-grid">
          {displaySubcategories.map((subcategory, index) => (
            <Link 
              to={`/category/${categorySlug}/${subcategory.slug}`} 
              key={subcategory.id} 
              className="subcategory-card"
              style={{ 
                animationDelay: `${0.1 * index}s`,
                borderColor: categoryInfo?.highlightColor || '#ff6b6b'
              }}
            >
              <div className="subcategory-image">
                {subcategory.image ? (
                  <img src={subcategory.image} alt={subcategory.name} />
                ) : (
                  <div className="placeholder-image" style={{ backgroundColor: `${categoryInfo?.highlightColor}22` }}></div>
                )}
              </div>
              <div className="subcategory-content">
                <h3 style={{ color: categoryInfo?.highlightColor }}>{subcategory.name}</h3>
                {subcategory.offerText && (
                  <div 
                    className="offer-badge"
                    style={{ backgroundColor: categoryInfo?.highlightColor || '#ff6b6b' }}
                  >
                    {subcategory.offerText}
                  </div>
                )}
              </div>
            </Link>
          ))}
        </div>
      </div>

      <div className="shopping-advantages">
        <h2 className="section-title">Why Shop With Us</h2>
        <div className="advantages-grid">
          <div className="advantage-card">
            <div className="advantage-icon">
              <i className="fas fa-truck"></i>
            </div>
            <h3>Free Shipping</h3>
            <p>On orders above ₹499</p>
          </div>
          <div className="advantage-card">
            <div className="advantage-icon">
              <i className="fas fa-undo"></i>
            </div>
            <h3>Easy Returns</h3>
            <p>30-day return policy</p>
          </div>
          <div className="advantage-card">
            <div className="advantage-icon">
              <i className="fas fa-shield-alt"></i>
            </div>
            <h3>Secure Payments</h3>
            <p>Multiple payment options</p>
          </div>
          <div className="advantage-card">
            <div className="advantage-icon">
              <i className="fas fa-headset"></i>
            </div>
            <h3>24/7 Support</h3>
            <p>We're always here to help</p>
          </div>
        </div>
      </div>

     
    </div>
      <Footer />
    </>
  );
};

export default CategoryPage;