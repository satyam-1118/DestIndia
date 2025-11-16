import React from 'react';
import App from './App';
import ErrorBoundary from './components/ErrorBoundary';

const AppWrapper = () => {
  return (
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  );
};

export default AppWrapper;