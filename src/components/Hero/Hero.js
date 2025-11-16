import React from "react";
import { useNavigate } from "react-router-dom";
import "./Hero.css";

const Hero = () => {
  const navigate = useNavigate();
  const offers = [
    {
      id: 1,
      title: "Women's Fashion",
      price: "Starting from ₹999",
      discount: "Up to 30% Off",
      image: "/Bags.png",
      categoryId: "672fa77e752909eb079f1cda",
      slug: "womens-fashion"
    },
    {
      id: 2,
      title: "Men's Fashion",
      price: "Starting from ₹399",
      discount: "Up to 20% Off",
      image: "/shopping.webp",
      categoryId: "672fa77e752909eb079f1cdb",
      slug: "mens-fashion"
    },
    {
      id: 3,
      title: "Kids wear",
      price: "Starting from ₹199",
      discount: "Up to 50% Off",
      image: "/kids.webp",
      categoryId: "672fa77e752909eb079f1cdc",
      slug: "kids-wear"
    },
    {
      id: 4,
      title: "Home & Kitchen",
      price: "Starting from ₹399",
      discount: "Up to 40% Off",
      image: "/kitchen.avif",
      categoryId: "672fa77e752909eb079f1cdd",
      slug: "home-kitchen"
    },
    {
      id: 5,
      title: "Furniture",
      price: "Starting from ₹299",
      discount: "Up to 60% Off",
      image: "/Furniture.png",
      categoryId: "672fa77e752909eb079f1cde",
      slug: "furniture"
    },
    {
      id: 6,
      title: "Beauty",
      price: "Starting from ₹299",
      discount: "Up to 60% Off",
      image: "/Stelatoes.png",
      categoryId: "672fa77e752909eb079f1cdf",
      slug: "beauty"
    },
  ];
  
  // Updated to use the category slug for routing
  const handleCategoryClick = (categorySlug) => {
    navigate(`/category/${categorySlug}`);
  };

  return (
    <section className="hero-section">
      <div className="top-banner">
        <img src="/Limitedoffer.png" alt="Top Banner" />
      </div>

      <div className="hero-banner">
        <div className="banner-text">
          <h1>HOT DEALS EVERYDAY</h1>
          <p>Explore the best offers and grab them now!</p>
        </div>
      </div>

      <div className="offer-cards-container">
        {offers.map((offer) => (
          <div
            key={offer.id}
            className="offer-card"
            onClick={() => handleCategoryClick(offer.slug)}
          >
            <img src={offer.image} alt={offer.title} className="offer-image" />
            <div className="offer-details">
              <h3 className="offer-title">{offer.title}</h3>
              <p className="offer-price">{offer.price}</p>
              <p className="offer-discount">{offer.discount}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Hero;