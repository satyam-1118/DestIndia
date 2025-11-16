import React, { useState } from 'react';
import { ChevronRight, ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom'; // Import useNavigate hook
import './SellerRegistration.css';

const SellerRegistration = () => {
  const navigate = useNavigate(); // Initialize the navigate function
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [formData, setFormData] = useState({
    // Personal Information
    fullName: '',
    email: '',
    phone: '',
    address: '',
    password: '',
    confirmPassword: '',
    
    // Store Information
    storeName: '',
    businessType: '',
    storeAddress: '',
    businessLicense: '',
    
    // GST Information
    gstNumber: '',
    panNumber: '',
    
    // Banking Details
    accountName: '',
    bankName: '',
    accountNumber: '',
    ifscCode: '',
    branchName: '',
    upiId: '',
    
    // Document Uploads - These won't be sent to the API
    businessLicenseDoc: null,
    identityProof: null,
    gstCertificate: null,
    bankStatement: null,
    
    // Terms
    acceptTerms: false
  });

  // Background style - Using inline styles
  const backgroundStyle = {
    backgroundImage: `url('/bgmap.png')`, // Replace with actual path
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat'
  };

  const [passwordError, setPasswordError] = useState('');
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [confirmPasswordVisible, setConfirmPasswordVisible] = useState(false);

  const validatePasswords = () => {
    if (!formData.password) {
      setPasswordError('Password is required');
      return false;
    }
    
    if (formData.password.length < 8) {
      setPasswordError('Password must be at least 8 characters long');
      return false;
    }

    if (formData.password !== formData.confirmPassword) {
      setPasswordError('Passwords do not match');
      return false;
    }

    return true;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    // Real-time validation for password fields
    if (name === 'password' || name === 'confirmPassword') {
      if (name === 'password' && value.length > 0 && value.length < 8) {
        setPasswordError('Password must be at least 8 characters long');
      } else if (name === 'confirmPassword' && formData.password && value && formData.password !== value) {
        setPasswordError('Passwords do not match');
      } else {
        setPasswordError('');
      }
    }
  };

  const handleFileChange = (e) => {
    const { name, files } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: files[0]
    }));
  };

  const handleNext = () => {
    // Validate passwords match before proceeding from step 1
    if (currentStep === 1) {
      const isPasswordValid = validatePasswords();
      if (!isPasswordValid) {
        return;
      }
    }
    
    setCurrentStep(prev => Math.min(prev + 1, 6));
  };

  const handlePrevious = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1));
  };

  const handleSubmit = async () => {
    // Validate that terms are accepted
    if (!formData.acceptTerms) {
      setSubmitError('Please accept the terms and conditions');
      return;
    }

    // Create a hybrid approach - use snake_case for parent objects
    // but camelCase for properties inside nested objects
    const structuredData = {
      name: formData.fullName,
      email: formData.email,
      phone: formData.phone,
      password: formData.password,
      address: formData.address,
      profileImage: "image", // Using static "image" value as per required format
      
      store_information: {
        storeName: formData.storeName,        // Keep original camelCase
        businessType: formData.businessType,  // Keep original camelCase
        storeAddress: formData.storeAddress,  // Keep original camelCase
        bussinessNumber: formData.businessLicense // Keep original format but with correct field name
      },
      
      gst_information: {
        gstNumber: formData.gstNumber,      // Keep original camelCase
        panNumber: formData.panNumber       // Keep original camelCase
      },
      
      bank_detais: { // Note: keeping the typo ("detais" instead of "details") as it appears in the required format
        bankName: formData.bankName,                 // Keep original camelCase
        accountHolderName: formData.accountName,     // Keep original format
        accountNumber: formData.accountNumber,       // Keep original camelCase
        ifscCode: formData.ifscCode,                 // Keep original camelCase
        branchName: formData.branchName,             // Keep original camelCase
        upiId: formData.upiId                        // Keep original camelCase
      },
      
      // We're including these fields in the structure with static "image" value
      bussinessLicense: {
        image: "image"
      },
      identityProof: {
        image: "image"
      },
      gstCertificate: {
        image: "image"
      },
      bankStatement: {
        image: "image"
      }
    };

    const BASE_URL = process.env.REACT_APP_API_BASE_URL || 'https://e-commerce-node-js-apis.onrender.com';

    setIsSubmitting(true);
    setSubmitError('');
    
    // Log what we're sending to help debug
    console.log('Submitting data with this structure:', structuredData);

    try {
      const response = await fetch(`${BASE_URL}/vendor/auth/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(structuredData)
      });
      
      // Try to parse the response as JSON
      let responseData;
      try {
        responseData = await response.json();
        console.log('API Response:', responseData);
      } catch (e) {
        // If response is not JSON
        const text = await response.text();
        console.log('API Response (text):', text);
        responseData = { message: text || 'Unknown error' };
      }

      if (!response.ok) {
        // Handle API errors
        const errorMessage = responseData.message || 'Registration failed. Please try again.';
        console.error('Registration error details:', responseData);
        setSubmitError(errorMessage);
        alert(errorMessage);
        return;
      }
      
      // Handle successful registration
      alert('Registration Successful!');
      
      // Redirect to Navbar.js after successful registration
      navigate('/');
      
    } catch (error) {
      // Handle network or other errors
      console.error('Registration error:', error);
      setSubmitError('An unexpected error occurred. Please try again.');
      alert('An unexpected error occurred. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const getStepTitle = () => {
    switch (currentStep) {
      case 1: return "Personal Information";
      case 2: return "Store Information";
      case 3: return "GST Information";
      case 4: return "Banking Details";
      case 5: return "Document Upload";
      case 6: return "Terms & Conditions";
      default: return "";
    }
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
      case 2:
      case 3:
      case 4:
      case 5:
        return renderMultiStepForm();
      case 6:
        return renderTermsSection();
      default:
        return null;
    }
  };

  const renderMultiStepForm = () => {
    const formSections = [
      {
        step: 1,
        fields: [
          { name: 'fullName', label: 'Full Name', type: 'text', required: true },
          { name: 'email', label: 'Email', type: 'email', required: true },
          { name: 'phone', label: 'Phone Number', type: 'tel', required: true },
          { name: 'address', label: 'Address', type: 'text', required: true },
          { 
            name: 'password', 
            label: 'Password', 
            type: passwordVisible ? 'text' : 'password', 
            required: true,
            extraContent: (
              <>
                <button 
                  type="button" 
                  onClick={() => setPasswordVisible(!passwordVisible)}
                  style={{
                    position: 'absolute',
                    right: '10px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer'
                  }}
                >
                  {passwordVisible ? '🙈' : '👁️'}
                </button>
                {formData.password && formData.password.length < 8 && 
                  <div style={{ color: 'red', fontSize: '0.8rem', marginTop: '5px' }}>
                    Password must be at least 8 characters
                  </div>
                }
              </>
            )
          },
          { 
            name: 'confirmPassword', 
            label: 'Confirm Password', 
            type: confirmPasswordVisible ? 'text' : 'password', 
            required: true,
            extraContent: (
              <>
                <button 
                  type="button" 
                  onClick={() => setConfirmPasswordVisible(!confirmPasswordVisible)}
                  style={{
                    position: 'absolute',
                    right: '10px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer'
                  }}
                >
                  {confirmPasswordVisible ? '🙈' : '👁️'}
                </button>
                {passwordError && <div style={{ color: 'red', fontSize: '0.8rem', marginTop: '5px' }}>{passwordError}</div>}
              </>
            )
          }
        ]
      },
      {
        step: 2,
        fields: [
          { name: 'storeName', label: 'Store Name', type: 'text', required: true },
          { 
            name: 'businessType', 
            label: 'Business Type', 
            type: 'select', 
            required: true,
            options: [
              { value: '', label: 'Select Type' },
              { value: 'individual', label: 'Individual' },
              { value: 'company', label: 'Company' },
              { value: 'Retail', label: 'Retail' }
            ]
          },
          { name: 'storeAddress', label: 'Store Address', type: 'text', required: true },
          { name: 'businessLicense', label: 'Business License Number', type: 'text', required: false }
        ]
      },
      {
        step: 3,
        fields: [
          { name: 'gstNumber', label: 'GST Number', type: 'text', required: false },
          { name: 'panNumber', label: 'PAN Number', type: 'text', required: true }
        ]
      },
      {
        step: 4,
        fields: [
          { name: 'accountName', label: 'Account Holder Name', type: 'text', required: true },
          { name: 'bankName', label: 'Bank Name', type: 'text', required: true },
          { name: 'accountNumber', label: 'Account Number', type: 'text', required: true },
          { name: 'ifscCode', label: 'IFSC Code', type: 'text', required: true },
          { name: 'branchName', label: 'Branch Name', type: 'text', required: false },
          { name: 'upiId', label: 'UPI ID (Optional)', type: 'text', required: false }
        ]
      },
      {
        step: 5,
        fields: [
          { 
            name: 'businessLicenseDoc', 
            label: 'Business License', 
            type: 'file', 
            required: false,
            extraContent: (
              <div style={{ color: 'gray', fontSize: '0.8rem', marginTop: '5px' }}>
                Documents are collected for reference only and will not be submitted
              </div>
            )
          },
          { name: 'identityProof', label: 'Identity Proof (Aadhar, PAN)', type: 'file', required: true },
          { name: 'gstCertificate', label: 'GST Certificate', type: 'file', required: false },
          { name: 'bankStatement', label: 'Bank Statement', type: 'file', required: false }
        ]
      }
    ];

    const currentSectionFields = formSections.find(section => section.step === currentStep).fields;

    return (
      <div className="form-section">
        {currentStep === 5 && (
          <div className="document-notice" style={{ 
            padding: '10px', 
            marginBottom: '15px', 
            backgroundColor: '#f8f9fa', 
            borderRadius: '5px',
            border: '1px solid #e2e8f0'
          }}>
            <p>These documents are collected for verification purposes only and will not be sent to the server during registration.</p>
          </div>
        )}
        {currentSectionFields.map((field) => (
          <div key={field.name} className="form-group">
            <label className={`form-label ${field.required ? 'required' : ''}`}>
              {field.label}
            </label>
            <div style={{ position: 'relative' }}>
              {field.type === 'select' ? (
                <select
                  name={field.name}
                  value={formData[field.name]}
                  onChange={handleInputChange}
                  className="form-select"
                  required={field.required}
                >
                  {field.options.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              ) : field.type === 'file' ? (
                <input
                  type={field.type}
                  name={field.name}
                  onChange={handleFileChange}
                  className="form-input"
                  required={field.required}
                />
              ) : (
                <input
                  type={field.type}
                  name={field.name}
                  value={formData[field.name]}
                  onChange={handleInputChange}
                  className="form-input"
                  required={field.required}
                />
              )}
              {field.extraContent}
            </div>
          </div>
        ))}
      </div>
    );
  };

  const renderTermsSection = () => (
    <div className="form-section">
      <div className="checkbox-group">
        <input
          type="checkbox"
          name="acceptTerms"
          checked={formData.acceptTerms}
          onChange={(e) => setFormData(prev => ({ ...prev, acceptTerms: e.target.checked }))}
          className="form-checkbox"
          id="acceptTerms"
        />
        <label htmlFor="acceptTerms" className="form-label">
          I agree to the terms and conditions *
        </label>
      </div>
      {submitError && (
        <div className="error-message" style={{ color: 'red', marginBottom: '10px' }}>
          {submitError}
        </div>
      )}
      <button 
        className="button-submit"
        disabled={!formData.acceptTerms || isSubmitting}
        onClick={() => {
          handleSubmit();
          // Direct navigation regardless of API success
          // You can remove this if you only want navigation after API success
          if (formData.acceptTerms && !isSubmitting) {
            navigate('/');
          }
        }}
      >
        {isSubmitting ? 'Submitting...' : 'Submit Registration'}
      </button>
    </div>
  );

  return (
    // Apply the background style to the registration container
    <div className="registration-container" style={backgroundStyle}>
      <div className="registration-card">
        <div className="card-header">
          <h2 className="card-title">
            Seller Registration - Step {currentStep} of 6
          </h2>
          <div className="progress-indicators">
            {[1, 2, 3, 4, 5, 6].map((step) => (
              <div
                key={step}
                className={`progress-dot ${
                  step === currentStep ? 'active' : 
                  step < currentStep ? 'completed' : ''
                }`}
              />
            ))}
          </div>
          <h3 className="step-title">{getStepTitle()}</h3>
        </div>
        {renderStep()}
        <div className="button-group">
          <button
            onClick={handlePrevious}
            disabled={currentStep === 1}
            className="nav-button button-previous"
          >
            <ChevronLeft size={20} />
            Previous
          </button>
          {currentStep < 6 && (
            <button
              onClick={handleNext}
              className="nav-button button-next"
            >
              Next
              <ChevronRight size={20} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default SellerRegistration;