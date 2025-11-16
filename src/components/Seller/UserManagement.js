import React, { useState } from 'react';
import './UserManagement.css';

const UserManagement = () => {
  const [searchFirstName, setSearchFirstName] = useState('');
  const [searchLastName, setSearchLastName] = useState('');
  const [searchEmailId, setSearchEmailId] = useState('');
  const [searchUserGroup, setSearchUserGroup] = useState('');

  const handleSearch = () => {
    // Implement search logic
    console.log('Searching with:', { 
      firstName: searchFirstName, 
      lastName: searchLastName, 
      emailId: searchEmailId, 
      userGroup: searchUserGroup 
    });
  };

  const handleReset = () => {
    setSearchFirstName('');
    setSearchLastName('');
    setSearchEmailId('');
    setSearchUserGroup('');
  };

  return (
    <div className="admin-user-management-container">
      {/* Breadcrumb and Header */}
      <div className="admin-page-header">
        <div className="admin-breadcrumb">
          <span className="admin-breadcrumb-item">User Management</span>
          <span className="admin-breadcrumb-separator">&gt;</span>
          <span className="admin-breadcrumb-item active">User Listing</span>
        </div>
      </div>

      {/* Search Form */}
      <div className="admin-search-container">
        <div className="admin-search-grid">
          {/* First Name Input */}
          <div className="admin-form-group">
            <label htmlFor="adminSearchFirstName" className="admin-form-label">First Name</label>
            <input
              id="adminSearchFirstName"
              type="text"
              placeholder="Enter User First Name"
              value={searchFirstName}
              onChange={(e) => setSearchFirstName(e.target.value)}
              className="admin-form-input"
            />
          </div>

          {/* Last Name Input */}
          <div className="admin-form-group">
            <label htmlFor="adminSearchLastName" className="admin-form-label">Last Name</label>
            <input
              id="adminSearchLastName"
              type="text"
              placeholder="Enter User Last Name"
              value={searchLastName}
              onChange={(e) => setSearchLastName(e.target.value)}
              className="admin-form-input"
            />
          </div>

          {/* Email Input */}
          <div className="admin-form-group">
            <label htmlFor="adminSearchEmailId" className="admin-form-label">Email ID</label>
            <input
              id="adminSearchEmailId"
              type="email"
              placeholder="Enter User Email ID"
              value={searchEmailId}
              onChange={(e) => setSearchEmailId(e.target.value)}
              className="admin-form-input"
            />
          </div>

          {/* User Group Dropdown */}
          <div className="admin-form-group">
            <label htmlFor="adminSearchUserGroup" className="admin-form-label">User Group</label>
            <select
              id="adminSearchUserGroup"
              value={searchUserGroup}
              onChange={(e) => setSearchUserGroup(e.target.value)}
              className="admin-form-select"
            >
              <option value="">--Please Select--</option>
              <option value="admin">Admin</option>
              <option value="user">User</option>
              <option value="manager">Manager</option>
            </select>
          </div>
        </div>

        {/* Search and Reset Buttons */}
        <div className="admin-form-actions">
          <button
            onClick={handleSearch}
            className="admin-btn admin-btn-primary"
          >
            Search
          </button>
          <button
            onClick={handleReset}
            className="admin-btn admin-btn-secondary"
          >
            Reset
          </button>
        </div>
      </div>

      {/* Add New User Button */}
      <div className="admin-add-user-container">
        <button className="admin-btn admin-btn-add-user">
          Add New User
        </button>
      </div>

      {/* Placeholder for User Table */}
      <div className="admin-user-table-container">
        {/* Table will be added in future implementation */}
      </div>
    </div>
  );
};

export default UserManagement ;