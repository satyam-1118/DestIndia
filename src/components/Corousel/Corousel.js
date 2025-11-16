import React, { useState, useEffect } from 'react';
import './Corousel.css';

const Carousel = () => {
    const [currentSlide, setCurrentSlide] = useState(0);
    
    // Updated slides with proper image paths and optional alt text
    const slides = [
        {
            image: 'img1.jpg',
            title: 'Premium Watches',
            description: 'Up to 80% off on luxury brands'
        },
        {
            image: 'img2.jpg',
            title: 'Fashion Sale',
            description: 'Extra discounts with code VDAY10'
        },
        {
            image: 'img3.jpg',
            title: 'Limited Offers',
            description: 'Shop now for the best deals'
        }
    ];
    
    const nextSlide = () => {
        setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    };
    
    const prevSlide = () => {
        setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
    };
    
    useEffect(() => {
        const timer = setInterval(nextSlide, 5000); // Auto-slide every 5 seconds
        return () => clearInterval(timer);
    }, []);
    
    // Handle keyboard navigation
    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === 'ArrowLeft') {
                prevSlide();
            } else if (e.key === 'ArrowRight') {
                nextSlide();
            }
        };
        
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, []);
    
    return (
        <div className="carousel">
            <button 
                className="carousel-button prev" 
                onClick={prevSlide}
                aria-label="Previous slide"
            >
                &#10094;
            </button>
            
            <div className="carousel-content">
                <img
                    src={slides[currentSlide].image}
                    alt={slides[currentSlide].title || "Carousel image"}
                    className="carousel-image"
                    loading="lazy" // Add lazy loading for performance
                />
                
                <div className="carousel-text">
                    <h2>{slides[currentSlide].title}</h2>
                    <p>{slides[currentSlide].description}</p>
                </div>
            </div>
            
            <button 
                className="carousel-button next" 
                onClick={nextSlide}
                aria-label="Next slide"
            >
                &#10095;
            </button>
            
            <div className="carousel-dots">
                {slides.map((_, index) => (
                    <span
                        key={index}
                        className={`dot ${currentSlide === index ? 'active' : ''}`}
                        onClick={() => setCurrentSlide(index)}
                        aria-label={`Go to slide ${index + 1}`}
                    ></span>
                ))}
            </div>
        </div>
    );
};

export default Carousel;