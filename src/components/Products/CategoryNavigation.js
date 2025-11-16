import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../Navbar/Navbar';
import Footer from '../Footer/Footer';
import './CategoryNavigation.css';

const CategoryNavigation = () => {
  const categories = [
    { 
      id: 'womens-fashion', 
      name: "Women's Fashion", 
      startPrice: '₹999', 
      discount: 'Up to 30% Off',
      slug: 'womens-fashion',
      image: '/Bags.png'
    },
    { 
      id: 'mens-fashion', 
      name: "Men's Fashion", 
      startPrice: '₹399', 
      discount: 'Up to 20% Off',
      slug: 'mens-fashion',
      image: '/shopping.webp'
    },
    { 
      id: 'kids-wear', 
      name: "Kids wear", 
      startPrice: '₹199', 
      discount: 'Up to 50% Off',
      slug: 'kids-wear',
      image: '/kids.webp'
    },
    { 
      id: 'home-kitchen', 
      name: "Home & Kitchen", 
      startPrice: '₹399', 
      discount: 'Up to 40% Off',
      slug: 'home-kitchen',
      image: '/kitchen.avif'
    },
    { 
      id: 'furniture', 
      name: "Furniture", 
      startPrice: '₹299', 
      discount: 'Up to 60% Off',
      slug: 'furniture',
      image: '/Furniture.png'
    },
    { 
      id: 'beauty', 
      name: "Beauty", 
      startPrice: '₹299', 
      discount: 'Up to 60% Off',
      slug: 'beauty',
      image: '/Cosmetics.png'
    },
  ];

  return (
    <>
      <Navbar />
      <div className="category-nav-container">
        <h2 className="category-nav-title">Shop By Category</h2>
        <div className="categories-grid">
          {categories.map((category) => (
            <Link 
              to={`/category/${category.slug}`} 
              key={category.id} 
              className="category-card"
            >
              <div className="category-image">
                {category.image ? (
                  <img src={category.image} alt={category.name} className="category-img" />
                ) : (
                  <div className="placeholder-image"></div>
                )}
              </div>
              <h3>{category.name}</h3>
              <p className="price">Starting from {category.startPrice}</p>
              <p className="discount">{category.discount}</p>
            </Link>
          ))}
        </div>
      </div>
      <Footer />
    </>
  );
};

export default CategoryNavigation;