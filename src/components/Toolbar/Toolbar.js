// src/components/Toolbar/Toolbar.js
import React from 'react';
import { Link } from 'react-router-dom';
import './Toolbar.css';

const Toolbar = () => {
  const toolbarItems = [
    { 
      name: 'WOMENSWEAR', 
      image: 'img2.jpg',
      categorySlug: 'womens-fashion'
    },
    { 
      name: 'MENSWEAR', 
      image: 'shopping.webp',
      categorySlug: 'mens-fashion'
    },
    { 
      name: 'BAGS', 
      image: 'Bags.png',
      categorySlug: 'bags',
      subcategorySlug: 'all-bags'
    },
    { 
      name: 'WATCHES', 
      image: 'img3.jpg',
      categorySlug: 'accessories',
      subcategorySlug: 'watches'
    },
    { 
      name: 'FOOTWEAR', 
      image: 'Sneakers.png',
      categorySlug: 'footwear',
      subcategorySlug: 'all-footwear'
    },
    { 
      name: 'KIDSWEAR', 
      image: 'kids.webp',
      categorySlug: 'kids-wear'
    },
    { 
      name: 'JEWELLERY', 
      image: 'jewellery.png',
      categorySlug: 'accessories',
      subcategorySlug: 'jewellery'
    },
    { 
      name: 'BEAUTY', 
      image: 'Cosmetics.png',
      categorySlug: 'beauty'
    },
    { 
      name: 'HOMES & LIVING', 
      image: 'Furniture.png',
      categorySlug: 'home-kitchen'
    },
    { 
      name: 'GADGETS', 
      image: 'gadgets.png',
      categorySlug: 'electronics',
      subcategorySlug: 'gadgets'
    }
  ];

  const getItemLink = (item) => {
    // If item has a subcategory, link directly to the subcategory page
    if (item.subcategorySlug) {
      return `/category/${item.categorySlug}/${item.subcategorySlug}`;
    }
    // Otherwise link to the category page
    return `/category/${item.categorySlug}`;
  };

  return (
    <section className="toolbar-section">
      <div className="toolbar-container">
        {toolbarItems.map((item, index) => (
          <Link 
            to={getItemLink(item)} 
            key={index} 
            className="toolbar-item"
          >
            <div className="toolbar-image-container">
              <img src={item.image} alt={item.name} className="toolbar-image" />
            </div>
            <h3 className="toolbar-name">{item.name}</h3>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default Toolbar;