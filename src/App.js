import React, { Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Pages
import HomePage from './pages/Home/HomePage';
import DashboardPage from './pages/Dashboard/DashboardPage';
import AboutUs from './components/Footer/QuickLinks/About';
import Contact from './components/Footer/QuickLinks/Contact';
import PrivacyPolicy from './components/Footer/QuickLinks/PrivacyPolicy';
import TermsAndConditions from './components/Footer/QuickLinks/TermsAndConditions';
import FAQ from './components/Footer/Support/FAQ.js';
import HelpCenter from './components/Footer/Support/HelpCenter';
import ReturnsAndRefunds from './components/Footer/Support/ReturnsAndRefunds';
import ShippingInformation from './components/Footer/Support/ShippingInformation';
import SellerHome from "./components/Seller/SellerHome";
import Signup from './components/Navbar/Signup';
import Login from './components/Navbar/Login.js';

// Category Components
import CategoryPage from './components/Products/CategoriesPage';
import SubcategoryPage from './components/Products/SubCategoryPage.js';
import ProductListingPage from './pages/Category/ProductListingPage';
import ProductDetails from './pages/Category/ProductDetails.js';
import Profile from './components/Profile/Profile';
import Wishlist from './components/Wishlist/Wishlist';
import SellerLogin from './components/Seller/SellerLogin.js';
import SellerRegistration from './components/Seller/SellerRegistration';
import SellerDashboard from './components/Seller/SellerDashboard';
import SellerHomeNav from './components/Seller/SellerHomeNav';
import SellerCategories from './components/Seller/SellerCatagories';
import Fees from './components/Seller/Fees.js';
import Cart from './components/Cart/Cart.js';
import MyAccount from './components/Seller/SellerDash/MyAccount.js';
import EditProfile from './components/Profile/EditProfile.js';
import RelatedProducts from './components/Products/RelatedProducts.js';
import SizeGuideModal from './components/Products/SizeGuideModal.js';
import UserManagement from './components/Seller/UserManagement.js';



import ProductListing2 from './components/Seller/Products/ProductListing2.js';

import AddProduct from './components/Seller/Products/AddProduct.js';

import AllOrders from './components/Seller/Products/AllOrdersPage.js';

import PendingOrdersPage from './components/Seller/Products/PendingOrdersPage.js';

import CompletedOrdersPage from './components/Seller/Products/CompletedOrdersPage.js';

import CancelledOrdersPage from './components/Seller/Products/CancelledOrdersPage.js';

import CustomerListing from './components/Seller/Customers/CustomerListings.js';

import ActiveCustomer from './components/Seller/Customers/ActiveCustomer.js';
import InventoryManagement from './components/Seller/InventoryManagement';
import ReportsPage from './components/Seller/Reports.js';
import FinancePage from './components/Seller/Finance.js';
import NotificationsPage from './components/Seller/Notifications.js';
import CategoriesProducts from './components/Products/CategoriesPage.js';
import OrderDetailsPage from './components/Seller/Products/OrdersDetailsPage.js';
import AllOrdersPage from './components/Seller/Products/AllOrdersPage.js';
import CategoryNavigation from './components/Products/CategoryNavigation.js';

// Error Handling
// import ErrorPage from './common/ErrorPage';

// Loading component for Suspense fallback
const LoadingFallback = () => (
  <div style={{ 
    display: 'flex', 
    justifyContent: 'center', 
    alignItems: 'center', 
    height: '100vh',
    fontSize: '20px'
  }}>
    Loading...
  </div>
);

const App = () => {
  return (
    <Router>
      <Suspense fallback={<LoadingFallback />}>
        <Routes>
          {/* Main Routes */}
          <Route path="/" element={<HomePage />} />
          <Route path="/dashboard/*" element={<DashboardPage />} />

          {/* Category Routes */}
          <Route path="/categories" element={<CategoryNavigation />} />
          <Route path="/category/:categorySlug" element={<CategoryPage />} />
          <Route path="/category/:categorySlug/:subcategorySlug" element={<SubcategoryPage />} />
          <Route path="/category/:categorySlug/:subcategorySlug/:itemSlug" element={<ProductListingPage />} />
          <Route path="/product/:id" element={<ProductDetails />} />
          <Route path="/products/:productId" element={<CategoriesProducts />} />

          {/* Footer Quick Links */}
          <Route path="/about" element={<AboutUs />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/terms" element={<TermsAndConditions />} />
          
          {/* Support Routes */}
          <Route path="/faq" element={<FAQ />} />
          <Route path="/help-center" element={<HelpCenter />} />
          <Route path="/returns" element={<ReturnsAndRefunds />} />
          <Route path="/shipping" element={<ShippingInformation />} />
          
          {/* User Authentication */}
          <Route path="/signup" element={<Signup />} />
          <Route path="/login" element={<Login />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/wishlist" element={<Wishlist />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/editprofile" element={<EditProfile />} />

          {/* Seller Routes */}
          <Route path="/seller" element={<SellerHome />} />
          <Route path="/sellerregistration" element={<SellerRegistration />} />
          <Route path="/sellerlogin" element={<SellerLogin />} />
          <Route path="/seller/dashboard" element={<SellerDashboard />} />
          <Route path="/seller-categories" element={<SellerCategories />} />
          <Route path="/Fees" element={<Fees />} />




          <Route path="/myaccount" element={<MyAccount />} />
          
          {/* Seller Dashboard Routes */}
          <Route path="/usermanagement" element={<UserManagement />} />
          <Route path="/products/listed" element={<ProductListing2 />} />
          <Route path="/products/add" element={<AddProduct />} />
          


          {/* Order Management */}
          <Route path="/orders/all" element={<AllOrders />} />
          <Route path="/orders/pending" element={<PendingOrdersPage />} />
          <Route path="/orders/completed" element={<CompletedOrdersPage />} />
          <Route path="/orders/cancelled" element={<CancelledOrdersPage />} />
          <Route path="/orders/all" element={<AllOrdersPage />} />
          <Route path="/orders/:orderId" element={<OrderDetailsPage />} />
          


          {/* Customer Management */}
          <Route path="/customers/all" element={<CustomerListing />} />
          <Route path="/customers/active" element={<ActiveCustomer />} />
          
          {/* Other Seller Features */}
          <Route path="/seller/inventory" element={<InventoryManagement />} />
          <Route path="/seller/reports" element={<ReportsPage />} />
          <Route path="/seller/finances" element={<FinancePage />} />
          <Route path="/seller/notifications" element={<NotificationsPage />} />
          
          {/* Product Components */}
          
          <Route path="/relatedproducts" element={<RelatedProducts />} />
          <Route path="/sizeguidemodal" element={<SizeGuideModal />} />
          
          {/* Explicit Error Route */}

        </Routes>
      </Suspense>
    </Router>
  );
};

export default App;