// import React, { useState } from 'react';
// import { ShoppingBag, Truck, CreditCard, TrendingUp, Smartphone, HelpCircle, UserPlus } from 'lucide-react';
// import './SellerCategories.css';


// const SellerCategories = () => {
//   const [activeCategory, setActiveCategory] = useState('create-account');

//   const categories = [
//     { 
//       id: 'create-account',
//       title: 'Create Account',
//       icon: UserPlus
//     },
//     { 
//       id: 'list-products',
//       title: 'List Products',
//       icon: ShoppingBag
//     },
//     { 
//       id: 'storage-shipping',
//       title: 'Storage & Shipping',
//       icon: Truck
//     },
//     { 
//       id: 'receive-payments',
//       title: 'Receive Payments',
//       icon: CreditCard
//     },
//     { 
//       id: 'grow-faster',
//       title: 'Grow Faster',
//       icon: TrendingUp
//     },
//     { 
//       id: 'seller-app',
//       title: 'Seller App',
//       icon: Smartphone
//     },
//     { 
//       id: 'help-support',
//       title: 'Help & Support',
//       icon: HelpCircle
//     }
//   ];

//   const categoryContent = {
//     'create-account': {
//       title: 'Create Your Seller Account',
//       content: (
//         <div className="space-y-8">
//           {/* Introduction */}
//           <div className="text-gray-700">
//             <p className="text-lg leading-relaxed">
//               Creating your Dest India seller account is a quick process, taking less than 10 minutes. 
//               Get started with just 3 documents and reach millions of customers across India.
//             </p>
//           </div>

//           {/* Required Documents Section */}
//           <div className="bg-gradient-to-r from-blue-50 to-white p-6 rounded-xl border border-blue-100">
//             <h3 className="text-xl font-semibold text-gray-800 mb-4">Required Documents</h3>
//             <ul className="space-y-4">
//               <li className="flex items-start">
//                 <div className="w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center mr-4 mt-1 flex-shrink-0">
//                   1
//                 </div>
//                 <div>
//                   <h4 className="font-medium text-gray-800 mb-1">GSTIN</h4>
//                   <p className="text-gray-600">Goods and Services Tax Identification Number</p>
//                 </div>
//               </li>
//               <li className="flex items-start">
//                 <div className="w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center mr-4 mt-1 flex-shrink-0">
//                   2
//                 </div>
//                 <div>
//                   <h4 className="font-medium text-gray-800 mb-1">PAN Card</h4>
//                   <p className="text-gray-600">For business verification</p>
//                 </div>
//               </li>
//               <li className="flex items-start">
//                 <div className="w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center mr-4 mt-1 flex-shrink-0">
//                   3
//                 </div>
//                 <div>
//                   <h4 className="font-medium text-gray-800 mb-1">Bank Account</h4>
//                   <p className="text-gray-600">Active account details for receiving payments</p>
//                 </div>
//               </li>
//             </ul>
//           </div>

//           {/* GSTIN Application Process */}
//           <div className="mt-8">
//             <div className="flex items-center mb-6">
//               <h3 className="text-xl font-semibold text-gray-800">Don't have a GSTIN?</h3>
//               <div className="ml-4 px-3 py-1 bg-blue-100 text-blue-600 text-sm font-medium rounded-full">
//                 Easy Process
//               </div>
//             </div>
            
//             <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//               {/* Step 1 */}
//               <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:border-blue-200 transition-all duration-300">
//                 <div className="flex items-center mb-4">
//                   <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center mr-4">
//                     <span className="text-blue-600 font-semibold text-lg">1</span>
//                   </div>
//                   <h4 className="font-semibold text-gray-800">Register at GST Portal</h4>
//                 </div>
//                 <p className="text-gray-600">Visit www.gst.gov.in to begin your registration process</p>
//                 <div className="mt-4 text-blue-600 text-sm font-medium">
//                   Quick Registration →
//                 </div>
//               </div>
              
//               {/* Step 2 */}
//               <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:border-blue-200 transition-all duration-300">
//                 <div className="flex items-center mb-4">
//                   <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center mr-4">
//                     <span className="text-blue-600 font-semibold text-lg">2</span>
//                   </div>
//                   <h4 className="font-semibold text-gray-800">Fill Application</h4>
//                 </div>
//                 <p className="text-gray-600">Complete the GST registration form with your business details</p>
//                 <div className="mt-4 text-blue-600 text-sm font-medium">
//                   View Requirements →
//                 </div>
//               </div>
              
//               {/* Step 3 */}
//               <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:border-blue-200 transition-all duration-300">
//                 <div className="flex items-center mb-4">
//                   <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center mr-4">
//                     <span className="text-blue-600 font-semibold text-lg">3</span>
//                   </div>
//                   <h4 className="font-semibold text-gray-800">Submit & Verify</h4>
//                 </div>
//                 <p className="text-gray-600">Submit your application and complete verification</p>
//                 <div className="mt-4 text-blue-600 text-sm font-medium">
//                   Learn More →
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* Additional Info */}
//           <div className="mt-8 p-4 bg-gray-50 rounded-lg border border-gray-100">
//             <p className="text-sm text-gray-600">
//               * The GSTIN registration process typically takes 3-5 working days. 
//               Make sure to keep all your business documents ready for a smooth registration process.
//             </p>
//           </div>
//         </div>
//       )
//     },
//     'list-products': {
//       title: 'List Your Products',
//       content: (
//         <div className="space-y-6">
//           <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
//             <h3 className="font-semibold text-lg mb-4">Popular Categories</h3>
//             <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
//               {[
//                 'Electronics & Mobiles',
//                 'Fashion & Clothing',
//                 'Home & Furniture',
//                 'Beauty & Personal Care',
//                 'Books & Stationery',
//                 'Sports & Fitness'
//               ].map((category) => (
//                 <div key={category} className="bg-gray-50 p-3 rounded-lg">
//                   <p className="font-medium text-sm">{category}</p>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>
//       )
//     },
//     'storage-shipping': {
//       title: 'Storage & Shipping Solutions',
//       content: (
//         <div className="space-y-6">
//           <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
//             <h3 className="font-semibold text-lg mb-4">Shipping Options</h3>
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//               <div className="bg-gray-50 p-4 rounded-lg">
//                 <h4 className="font-medium mb-2">Flipkart Assured</h4>
//                 <p className="text-gray-600 text-sm">Premium shipping service with quality checks</p>
//                 <ul className="mt-3 space-y-2 text-sm text-gray-600">
//                   <li>• Quality verification</li>
//                   <li>• Faster delivery</li>
//                   <li>• Better visibility</li>
//                 </ul>
//               </div>
//               <div className="bg-gray-50 p-4 rounded-lg">
//                 <h4 className="font-medium mb-2">Self-Ship</h4>
//                 <p className="text-gray-600 text-sm">Manage your own shipping</p>
//                 <ul className="mt-3 space-y-2 text-sm text-gray-600">
//                   <li>• Flexible fulfillment</li>
//                   <li>• Own delivery partners</li>
//                   <li>• Custom packaging</li>
//                 </ul>
//               </div>
//             </div>
//           </div>
//         </div>
//       )
//     },
//     'receive-payments': {
//       title: 'Payment Management',
//       content: (
//         <div className="space-y-6">
//           <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
//             <h3 className="font-semibold text-lg mb-4">Payment Options</h3>
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//               <div className="bg-gray-50 p-4 rounded-lg">
//                 <h4 className="font-medium mb-2">Regular Settlement</h4>
//                 <ul className="space-y-2 text-sm text-gray-600">
//                   <li>• 7-14 days payment cycle</li>
//                   <li>• Direct bank transfer</li>
//                   <li>• Detailed statements</li>
//                 </ul>
//               </div>
//               <div className="bg-gray-50 p-4 rounded-lg">
//                 <h4 className="font-medium mb-2">Express Payout</h4>
//                 <ul className="space-y-2 text-sm text-gray-600">
//                   <li>• Faster settlements</li>
//                   <li>• Priority processing</li>
//                   <li>• Premium feature</li>
//                 </ul>
//               </div>
//             </div>
//           </div>
//         </div>
//       )
//     },
//     'grow-faster': {
//       title: 'Grow Your Business',
//       content: (
//         <div className="space-y-6">
//           <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
//             <h3 className="font-semibold text-lg mb-4">Growth Tools</h3>
//             <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//               <div className="bg-gray-50 p-4 rounded-lg">
//                 <h4 className="font-medium mb-2">Analytics Dashboard</h4>
//                 <p className="text-gray-600 text-sm">Track performance metrics</p>
//               </div>
//               <div className="bg-gray-50 p-4 rounded-lg">
//                 <h4 className="font-medium mb-2">Marketing Tools</h4>
//                 <p className="text-gray-600 text-sm">Promote your products</p>
//               </div>
//               <div className="bg-gray-50 p-4 rounded-lg">
//                 <h4 className="font-medium mb-2">Business Insights</h4>
//                 <p className="text-gray-600 text-sm">Data-driven decisions</p>
//               </div>
//             </div>
//           </div>
//         </div>
//       )
//     },
//     'seller-app': {
//       title: 'Mobile App Features',
//       content: (
//         <div className="space-y-6">
//           <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
//             <h3 className="font-semibold text-lg mb-4">Manage On The Go</h3>
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//               <div className="bg-gray-50 p-4 rounded-lg">
//                 <h4 className="font-medium mb-2">Order Management</h4>
//                 <ul className="space-y-2 text-sm text-gray-600">
//                   <li>• Real-time notifications</li>
//                   <li>• Quick order processing</li>
//                   <li>• Order tracking</li>
//                 </ul>
//               </div>
//               <div className="bg-gray-50 p-4 rounded-lg">
//                 <h4 className="font-medium mb-2">Inventory Control</h4>
//                 <ul className="space-y-2 text-sm text-gray-600">
//                   <li>• Stock updates</li>
//                   <li>• Price management</li>
//                   <li>• Product listings</li>
//                 </ul>
//               </div>
//             </div>
//           </div>
//         </div>
//       )
//     },
//     'help-support': {
//       title: 'Help & Support',
//       content: (
//         <div className="space-y-6">
//           <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
//             <h3 className="font-semibold text-lg mb-4">Support Options</h3>
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//               <div className="bg-gray-50 p-4 rounded-lg">
//                 <h4 className="font-medium mb-2">24/7 Support</h4>
//                 <ul className="space-y-2 text-sm text-gray-600">
//                   <li>• Chat support</li>
//                   <li>• Email assistance</li>
//                   <li>• Phone support</li>
//                 </ul>
//               </div>
//               <div className="bg-gray-50 p-4 rounded-lg">
//                 <h4 className="font-medium mb-2">Help Center</h4>
//                 <ul className="space-y-2 text-sm text-gray-600">
//                   <li>• Knowledge base</li>
//                   <li>• Video tutorials</li>
//                   <li>• FAQs</li>
//                 </ul>
//               </div>
//             </div>
//           </div>
//         </div>
//       )
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gray-50">
//       <div className="container mx-auto px-4 py-8">
//         <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
//           {/* Sidebar Navigation */}
//           <div className="md:col-span-1">
//             <nav className="space-y-1">
//               {categories.map((category) => {
//                 const Icon = category.icon;
//                 return (
//                   <button
//                     key={category.id}
//                     onClick={() => setActiveCategory(category.id)}
//                     className={`w-full flex items-center text-left px-4 py-3 rounded-lg transition-colors ${
//                       activeCategory === category.id
//                         ? 'bg-blue-50 text-blue-600 font-medium'
//                         : 'text-gray-600 hover:bg-gray-50'
//                     }`}
//                   >
//                     <Icon className="w-5 h-5 mr-2" />
//                     {category.title}
//                   </button>
//                 );
//               })}
//             </nav>
//           </div>

//           {/* Content Area */}
//           <div className="md:col-span-3">
//             <div className="bg-white rounded-lg shadow-sm p-6">
//               <h2 className="text-2xl font-semibold mb-6">
//                 {categoryContent[activeCategory].title}
//               </h2>
//               {categoryContent[activeCategory].content}
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default SellerCategories;