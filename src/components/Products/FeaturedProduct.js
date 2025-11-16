import React, { useEffect, useState } from 'react';
import { Star, ShoppingCart } from 'lucide-react';

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL; // Load from .env

const FeaturedProduct = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch(`${API_BASE_URL}/featured-products`)
      .then(response => {
        if (!response.ok) {
          throw new Error('Failed to fetch products');
        }
        return response.json();
      })
      .then(data => {
        setProducts(data);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Loading featured products...</p>;
  if (error) return <p></p>;

  return (
    <div className="products-grid">
      {products.map(product => (
        <div key={product.id} className="product-card">
          <div className="product-image">
            <img 
              src={product.image || "/placeholder.jpg"} 
              alt={product.name} 
            />
            <span className="featured-badge">Featured</span>
          </div>

          <div className="product-details">
            <h2>{product.name}</h2>
            <p className="product-description">{product.description}</p>

            <div className="product-pricing">
              <span className="current-price">₹{product.currentPrice}</span>
              <span className="original-price">₹{product.originalPrice}</span>
            </div>

            <div className="product-rating">
              {Array.from({ length: product.rating }, (_, i) => (
                <Star key={i} size={16} color="#FFD700" />
              ))}
              <span>({product.reviews} reviews)</span>
            </div>

            <button className="add-to-cart">
              <ShoppingCart size={18} /> Add to Cart
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default FeaturedProduct;