import React, { useEffect, useState } from "react";
import Navbar from "../../components/Navbar/DashNavBar";
import Footer from "../../components/Footer/Footer";
import Hero from "../../components/Hero/Hero";
import Corousel from "../../components/Corousel/Corousel";
import Toolbar from "../../components/Toolbar/Toolbar";



const Dashboard = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      setIsLoggedIn(true);
    }
  }, []);

  return (
    <div>
      <Navbar isLoggedIn={isLoggedIn} />
      <Corousel/>
      <Toolbar/>
      <Hero />
      
      

      <div className="container mx-auto p-4">
        
        
      </div>
      <Footer />
    </div>
  );
};

export default Dashboard;