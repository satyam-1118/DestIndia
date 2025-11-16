import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, ChevronDown, ChevronRight, Search, Heart, User, Crown } from 'lucide-react';
import { ShoppingBag } from 'lucide-react';
import { categories } from '../../data/categories';
import './Navbar.css';

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState(Object.keys(categories)[0]);
  const [showMegaMenu, setShowMegaMenu] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const handleCategoryHover = (categoryKey) => {
    setActiveCategory(categoryKey);
  };

  const generateCategoryUrl = (categorySlug, subcategorySlug, itemSlug) => {
    return `/category/${categorySlug}/${subcategorySlug}/${itemSlug}`;
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-left">
          <Link to="/" className="logo">
            <img src="/logo.png" alt="Logo" className="logo-img" />
          </Link>

          {/* Categories Mega Menu */}
          <div className="categories-wrapper">
            <div className="dropdown" 
                 onMouseEnter={() => setShowMegaMenu(true)}
                 onMouseLeave={() => setShowMegaMenu(false)}>
              <button className="dropdown-btn">
                <span>Categories</span>
                <ChevronDown className="w-4 h-4" />
              </button>

              {/* Mega Menu */}
              <div className="mega-menu">
                <div className="parent-menu">
                  {Object.entries(categories).map(([categorySlug, category]) => (
                    <div
                      key={categorySlug}
                      className="parent-item"
                      data-category={categorySlug}
                      onMouseEnter={() => handleCategoryHover(categorySlug)}
                    >
                      <span>{category.title}</span>
                      <ChevronRight className="w-4 h-4" />
                    </div>
                  ))}
                </div>

                <div className="submenu-container">
                  <div className="submenu-grid">
                    {categories[activeCategory]?.subcategories.map((subcategory, idx) => (
                      <div key={idx} className="submenu-column">
                        <h3>{subcategory.title}</h3>
                        <ul>
                          {subcategory.items.map((item, itemIdx) => (
                            <li key={itemIdx}>
                              <Link to={generateCategoryUrl(
                                activeCategory,
                                subcategory.slug,
                                item.slug
                              )}>
                                {item.name}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <Link to="/seller" className="nav-link bg-white">
            <Crown className="w-4 h-4" color="#DAA520" />
            <span>Become a Seller</span>
          </Link>
        </div>

        <div className="navbar-center">
          <div className="search-container">
            <Search className="search-icon" />
            <input type="text" placeholder="Search for products, brands and more" />
            <button className="search-btn">Search</button>
          </div>
        </div>

        <div className="navbar-right">
        
            <Link to="/profile" className="nav-link login-link">
              <User className="nav-icon" />
              <span>Profile</span>
            </Link>
            <div className="profile-dropdown-content"> 
           
                
                <Link to="/login" className="login-signup-btn">LOGIN / SIGNUP</Link>
          
              
        
          </div>

          <Link to="/wishlist" className="nav-link wishlist-link">
            <Heart className="nav-icon" />
            <span>Wishlist</span>
          </Link>

          <Link to="/cart" className="nav-link cart-link">
            <ShoppingBag className="nav-icon" />
            <span>Bag</span>
          </Link>
        </div>

        <button className="mobile-menu-btn" onClick={toggleMobileMenu}>
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="mobile-menu">
          <div className="mobile-search">
            <Search className="search-icon" />
            <input type="text" placeholder="Search for products, brands and more" />
          </div>

          <div className="mobile-categories">
            {Object.entries(categories).map(([categorySlug, category]) => (
              <div key={categorySlug} className="mobile-category">
                <button 
                  className="mobile-category-btn"
                  onClick={() => handleCategoryHover(categorySlug)}
                >
                  <span>{category.title}</span>
                  <ChevronDown 
                    className={`transform transition-transform ${
                      activeCategory === categorySlug ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {activeCategory === categorySlug && (
                  <div className="mobile-subcategories">
                    {category.subcategories.map((subcategory, idx) => (
                      <div key={idx} className="mobile-subcategory-section">
                        <h3>{subcategory.title}</h3>
                        <ul>
                          {subcategory.items.map((item, itemIdx) => (
                            <li key={itemIdx}>
                              <Link to={generateCategoryUrl(
                                categorySlug,
                                subcategory.slug,
                                item.slug
                              )}>
                                {item.name}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;