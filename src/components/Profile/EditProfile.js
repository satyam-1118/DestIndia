import React, { useState, useEffect } from 'react';
import { Camera } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import './EditProfile.css';

const EditProfile = () => {
  const navigate = useNavigate();
  // Get saved data from localStorage or use default empty values
  const getSavedData = () => {
    const saved = localStorage.getItem('userProfile');
    return saved ? JSON.parse(saved) : {
      firstName: '',
      lastName: '',
      profilePicture: null
    };
  };

  const [profileData, setProfileData] = useState(getSavedData);
  const [preview, setPreview] = useState(profileData.profilePicture || '/api/placeholder/48/48');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setProfileData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const imageUrl = reader.result;
        setPreview(imageUrl);
        setProfileData(prev => ({
          ...prev,
          profilePicture: imageUrl
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    localStorage.setItem('userProfile', JSON.stringify(profileData));
    navigate('/');
  };

  const handleCancel = () => {
    navigate('/');
  };

  return (
    <div className="profile-container">
      <div className="profile-header">
        <div className="profile-picture-container">
          <div className="profile-picture">
            <img 
              src={preview}
              alt="Profile"
            />
          </div>
          <label className="camera-button">
            <Camera />
            <input
              type="file"
              className="hidden"
              accept="image"
              onChange={handleImageChange}
            />
          </label>
        </div>
        <div className="profile-info">
          <h2 className="profile-greeting">Hello,</h2>
          <p className="profile-name">
            {profileData.firstName || 'Enter'} {profileData.lastName || 'Name'}
          </p>
        </div>
      </div>

      <div className="personal-info-section">
        <h3 className="section-title">Personal Information</h3>
        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="form-group">
              <label className="form-label">First Name</label>
              <input
                type="text"
                name="firstName"
                value={profileData.firstName}
                onChange={handleInputChange}
                className="form-input"
                placeholder="Enter first name"
                required
              />
            </div>
            <div className="form-group">
              <label className="form-label">Last Name</label>
              <input
                type="text"
                name="lastName"
                value={profileData.lastName}
                onChange={handleInputChange}
                className="form-input"
                placeholder="Enter last name"
                required
              />
            </div>
          </div>
          
          <div className="button-container">
            <button
              type="button"
              className="cancel-button"
              onClick={handleCancel}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="save-button"
            >
              SAVE
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditProfile;