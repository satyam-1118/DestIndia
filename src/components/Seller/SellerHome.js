import React from 'react';
import './SellerHome.css';
import SellerHomeNav from './SellerHomeNav';
import Footer from "../Footer/Footer";
import SellerCatagories from './SellerCatagories';
import Fees from './Fees';
import Grow from './Grow';
// import Learn from '/Learn';
const SellerHome = () => {
return (
  <div>
     <SellerHomeNav />
     <br/>

     <SellerCatagories />
     <br/>
     <br/>
     <br/>
     <Fees />
     <Grow />
  

      <Footer />

  </div>
);
};
export default SellerHome;