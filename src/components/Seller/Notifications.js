// NotificationsPage.js
import React, { useState } from 'react';
import Sidebar from './Common/Sidebar';
import './NotificationsPage.css';

const NotificationsPage = () => {
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      type: 'order',
      title: 'New Order Received',
      message: 'Order #1234 has been placed for Gaming Laptop XPS 15',
      time: '2 minutes ago',
      status: 'unread',
      priority: 'high'
    },
    {
      id: 2,
      type: 'system',
      title: 'Low Stock Alert',
      message: 'Wireless Gaming Mouse is running low on stock (5 items remaining)',
      time: '1 hour ago',
      status: 'unread',
      priority: 'medium'
    },
    {
      id: 3,
      type: 'payment',
      title: 'Payment Received',
      message: 'Payment of $299.99 received for Order #1230',
      time: '3 hours ago',
      status: 'read',
      priority: 'low'
    },
    {
      id: 4,
      type: 'review',
      title: 'New Customer Review',
      message: 'A customer left a 5-star review for Gaming Laptop XPS 15',
      time: '5 hours ago',
      status: 'read',
      priority: 'medium'
    },
    {
      id: 5,
      type: 'system',
      title: 'System Maintenance',
      message: 'Scheduled maintenance will occur on Feb 25, 2024 at 2:00 AM EST',
      time: '1 day ago',
      status: 'read',
      priority: 'high'
    }
  ]);

  const [filter, setFilter] = useState('all');

  const getNotificationIcon = (type) => {
    switch(type) {
      case 'order':
        return '🛍️';
      case 'system':
        return '⚙️';
      case 'payment':
        return '💰';
      case 'review':
        return '⭐';
      default:
        return '📌';
    }
  };

  const markAsRead = (id) => {
    setNotifications(notifications.map(notif => 
      notif.id === id ? { ...notif, status: 'read' } : notif
    ));
  };

  const markAllAsRead = () => {
    setNotifications(notifications.map(notif => ({ ...notif, status: 'read' })));
  };

  const deleteNotification = (id) => {
    setNotifications(notifications.filter(notif => notif.id !== id));
  };

  const filteredNotifications = notifications.filter(notif => {
    if (filter === 'all') return true;
    if (filter === 'unread') return notif.status === 'unread';
    return notif.type === filter;
  });

  return (
    <div className="layout">
      <div className="sidebar-container">
        <Sidebar />
      </div>
      <div className="main-content">
        <div className="notifications-header">
          <h1>Notifications</h1>
          <div className="notifications-controls">
            <select 
              className="filter-select"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            >
              <option value="all">All Notifications</option>
              <option value="unread">Unread</option>
              <option value="order">Orders</option>
              <option value="system">System</option>
              <option value="payment">Payments</option>
              <option value="review">Reviews</option>
            </select>
            <button 
              className="action-btn"
              onClick={markAllAsRead}
            >
              Mark All as Read
            </button>
          </div>
        </div>

        <div className="notifications-summary">
          <div className="summary-item">
            <span className="label">All</span>
            <span className="value">{notifications.length}</span>
          </div>
          <div className="summary-item">
            <span className="label">Unread</span>
            <span className="value">{notifications.filter(n => n.status === 'unread').length}</span>
          </div>
        </div>

        <div className="notifications-list">
          {filteredNotifications.map(notification => (
            <div 
              key={notification.id} 
              className={`notification-card ${notification.status} ${notification.priority}`}
            >
              <div className="notification-icon">
                {getNotificationIcon(notification.type)}
              </div>
              <div className="notification-content">
                <div className="notification-header">
                  <h3>{notification.title}</h3>
                  <span className="notification-time">{notification.time}</span>
                </div>
                <p className="notification-message">{notification.message}</p>
                <div className="notification-footer">
                  <div className="tags">
                    <span className={`type-tag ${notification.type}`}>
                      {notification.type}
                    </span>
                    <span className={`priority-tag ${notification.priority}`}>
                      {notification.priority}
                    </span>
                  </div>
                  <div className="actions">
                    {notification.status === 'unread' && (
                      <button 
                        className="action-link"
                        onClick={() => markAsRead(notification.id)}
                      >
                        Mark as Read
                      </button>
                    )}
                    <button 
                      className="action-link delete"
                      onClick={() => deleteNotification(notification.id)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default NotificationsPage;

