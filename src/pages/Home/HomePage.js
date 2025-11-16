import React from 'react';
import Navbar from '../../components/Navbar/Navbar';
import Footer from '../../components/Footer/Footer';
import Carousel from '../../components/Corousel/Corousel';
import Toolbar from '../../components/Toolbar/Toolbar'; // Updated import
import './HomePage.css';

import Hero from '../../components/Hero/Hero';
import FeaturedProduct from '../../components/Products/FeaturedProduct';

const HomePage = () => {
  return (
    <div>
      <Navbar />
      <main className="dashboard">
        <Carousel />
        <Toolbar /> {/* Updated component name */}
        <Hero />
       <FeaturedProduct/>
      </main>
      <Footer />
    </div>
  );
};

export default HomePage;