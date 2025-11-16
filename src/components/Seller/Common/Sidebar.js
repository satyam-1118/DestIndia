// Sidebar.js
import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import './Sidebar.css';
import {
  Store,
  LayoutDashboard,
  Package,
  ShoppingBag,
  Users,
  DollarSign,
  MessageSquare,
  Bell,
  Settings,
  ChevronRight,
  ListOrdered,
  PlusCircle,
  AlertCircle,
  FolderClosed,
  Clock,
  CheckCircle2,
  XCircle,
  UserCircle,
  Star,
  Warehouse
} from 'lucide-react';

const Sidebar = () => {
  const [openMenus, setOpenMenus] = useState({});
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = [
    
    { icon: Store, label: 'My Store', type: 'header',path:'/Seller/Dashboard' },
    { icon: Warehouse, label: 'Inventory', path: '/Seller/Inventory' },
    { icon: LayoutDashboard, label: 'Reports', path: '/Seller/Reports' },
    { 
      icon: Package, 
      label: 'Products',
      hasSubmenu: true,
      submenu: [
        { icon: ListOrdered, label: 'Listed Products', path: '/products/listed' },
        { icon: PlusCircle, label: 'Add Product', path: '/products/add' },
        { icon: AlertCircle, label: 'Unapproved Products', path: '/products/unapproved' },
      ]
    },
    { 
      icon: ShoppingBag, 
      label: 'Orders',
      hasSubmenu: true,
      submenu: [
        { icon: ListOrdered, label: 'All Orders', path: '/orders/all' },
        { icon: Clock, label: 'Pending Orders', path: '/orders/pending' },
        { icon: CheckCircle2, label: 'Completed Orders', path: '/orders/completed' },
        { icon: XCircle, label: 'Cancelled Orders', path: '/orders/cancelled' }
      ]
    },
    { 
      icon: Users, 
      label: 'Customers',
      hasSubmenu: true,
      submenu: [
        { icon: UserCircle, label: 'All Customers', path: '/customers/all' },
        { icon: Users, label: 'Active Customers', path: '/customers/active' },
        
      ]
    },
    { icon: DollarSign, label: 'Finances', path: '/Seller/finances' },
    
    { icon: Bell, label: 'Notifications', path: '/Seller/Notifications' },
    
  ];

  const handleNavigation = (path, label) => {
    if (path) {
      navigate(path);
    }
    if (label && menuItems.find(item => item.label === label)?.hasSubmenu) {
      toggleSubmenu(label);
    }
  };

  const toggleSubmenu = (label) => {
    setOpenMenus(prev => ({
      ...prev,
      [label]: !prev[label]
    }));
  };

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <div className="sidebar">
      <div className="sidebar-content">
        {menuItems.map((item, index) => {
          if (item.type === 'footer') return null;
          
          const Icon = item.icon;
          const isOpen = openMenus[item.label];
          const active = item.path ? isActive(item.path) : false;
          
          if (item.type === 'header') {
            return (
              <div key={index} className="header-item">
                <Icon className="icon" size={20} />
                <span>{item.label}</span>
              </div>
            );
          }

          return (
            <div key={index}>
              <div 
                className={`menu-item ${active ? 'active' : ''} ${item.hasSubmenu && isOpen ? 'active' : ''}`}
                onClick={() => handleNavigation(item.path, item.label)}
              >
                <div className="item-content">
                  <Icon className="icon" size={20} />
                  <span>{item.label}</span>
                </div>
                {item.hasSubmenu && (
                  <ChevronRight 
                    className={`chevron ${isOpen ? 'rotate' : ''}`} 
                    size={16} 
                  />
                )}
              </div>
              
              {item.hasSubmenu && (
                <div className={`submenu ${isOpen ? 'open' : ''}`}>
                  {item.submenu.map((subItem, subIndex) => {
                    const SubIcon = subItem.icon;
                    const subActive = isActive(subItem.path);
                    return (
                      <div 
                        key={subIndex} 
                        className={`submenu-item ${subActive ? 'active' : ''}`}
                        onClick={() => handleNavigation(subItem.path)}
                      >
                        <SubIcon className="submenu-icon" size={16} />
                        <span>{subItem.label}</span>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
      
      <div className="sidebar-footer">
        {menuItems
          .filter(item => item.type === 'footer')
          .map((item, index) => {
            const Icon = item.icon;
            const active = item.path ? isActive(item.path) : false;
            return (
              <div 
                key={index} 
                className={`menu-item ${active ? 'active' : ''}`}
                onClick={() => handleNavigation(item.path)}
              >
                <div className="item-content">
                  <Icon className="icon" size={20} />
                  <span>{item.label}</span>
                </div>
              </div>
            );
          })}
      </div>
    </div>
  );
};

export default Sidebar;