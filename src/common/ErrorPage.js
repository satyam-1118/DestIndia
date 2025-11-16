import React from 'react';
import { useNavigate } from 'react-router-dom';

// Error page component that works with both React Router v6 and v6.4+
const ErrorPage = (props) => {
  const navigate = useNavigate();
  
  // Get error information from props
  const errorMessage = props.errorMessage || "An unexpected error occurred";
  const errorStatus = props.status || 500;

  // Styles for the error page
  const styles = {
    container: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '100vh',
      backgroundColor: '#f8f9fa',
      padding: '20px',
      fontFamily: 'Arial, sans-serif',
      color: '#333'
    },
    logoContainer: {
      marginBottom: '30px'
    },
    logo: {
      maxWidth: '200px'
    },
    errorCode: {
      fontSize: '120px',
      fontWeight: 'bold',
      color: '#f77e7e',
      marginBottom: '10px',
      textShadow: '2px 2px 4px rgba(0, 0, 0, 0.1)'
    },
    heading: {
      fontSize: '32px',
      fontWeight: 'bold',
      marginBottom: '20px',
      textAlign: 'center'
    },
    message: {
      fontSize: '18px',
      maxWidth: '600px',
      textAlign: 'center',
      marginBottom: '40px',
      lineHeight: '1.6'
    },
    buttonContainer: {
      display: 'flex',
      gap: '15px'
    },
    button: {
      padding: '12px 24px',
      backgroundColor: '#f77e7e',
      color: 'white',
      border: 'none',
      borderRadius: '4px',
      fontSize: '16px',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      fontWeight: 'bold'
    },
    secondaryButton: {
      padding: '12px 24px',
      backgroundColor: 'white',
      color: '#333',
      border: '1px solid #ccc',
      borderRadius: '4px',
      fontSize: '16px',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      fontWeight: 'bold'
    },
    footer: {
      marginTop: '60px',
      fontSize: '14px',
      color: '#777'
    }
  };

  // Handle navigation
  const goToHome = () => {
    navigate('/');
  };

  const goBack = () => {
    navigate(-1);
  };

  return (
    <div style={styles.container}>
      {/* Logo */}
      <div style={styles.logoContainer}>
        <img 
          src="/logo.png" 
          alt="Dest-India Logo" 
          style={styles.logo}
          onError={(e) => {
            // If the logo doesn't load, try a different path
            e.target.src = "/assets/logo.png";
            // Add a second error handler in case the alternate path also fails
            e.target.onerror = () => {
              e.target.style.display = 'none';
            };
          }}
        />
      </div>
      
      {/* Error Code */}
      <div style={styles.errorCode}>{errorStatus}</div>
      
      {/* Heading */}
      <h1 style={styles.heading}>Oops! Something went wrong</h1>
      
      {/* Error Message */}
      <p style={styles.message}>
        {errorMessage}. We apologize for the inconvenience. Please try again or navigate back to the homepage.
      </p>
      
      {/* Navigation Buttons */}
      <div style={styles.buttonContainer}>
        <button 
          style={styles.button}
          onClick={goToHome}
        >
          Go to Homepage
        </button>
        
        <button 
          style={styles.secondaryButton}
          onClick={goBack}
        >
          Go Back
        </button>
      </div>
      
      {/* Footer */}
      <div style={styles.footer}>
        © {new Date().getFullYear()} Dest-India. All rights reserved.
      </div>
    </div>
  );
};

export default ErrorPage;