import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { categories, getBreadcrumbItems } from '../../data/categories';
import LoadingSpinner from '../../common/LoadingSpinner';
import ErrorMessage from '../../common/ErrorPage';
import './Subcategory.css';

const SubcategoryPage = () => {
  const { categoryName, subcategoryTitle } = useParams();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [subcategoryData, setSubcategoryData] = useState(null);

  useEffect(() => {
    const fetchSubcategoryData = () => {
      try {
        setLoading(true);
        const category = categories[categoryName];
        if (!category) {
          throw new Error('Category not found');
        }

        const subcategory = category.subcategories.find(
          sub => sub.title === subcategoryTitle
        );
        if (!subcategory) {
          throw new Error('Subcategory not found');
        }

        setSubcategoryData(subcategory);
        setError(null);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchSubcategoryData();
  }, [categoryName, subcategoryTitle]);

  if (loading) {
    return <LoadingSpinner />;
  }

  if (error) {
    return <ErrorMessage message={error} />;
  }

  const breadcrumbItems = getBreadcrumbItems(categoryName, subcategoryTitle);

  return (
    <div className="subcategory-page">
      {/* Breadcrumb Navigation */}
      <nav className="breadcrumb-nav">
        {breadcrumbItems.map((item, index) => (
          <span key={index}>
            {index > 0 && <span className="breadcrumb-separator">/</span>}
            {index === breadcrumbItems.length - 1 ? (
              <span className="breadcrumb-current">{item.label}</span>
            ) : (
              <Link to={item.path} className="breadcrumb-link">
                {item.label}
              </Link>
            )}
          </span>
        ))}
      </nav>

      <div className="subcategory-content">
        <h1 className="subcategory-title">{subcategoryTitle}</h1>
        
        <div className="items-grid">
          {subcategoryData.items.map((item, index) => (
            <Link
              key={index}
              to={`/category/${categoryName}/${subcategoryTitle}/${item}`}
              className="item-card"
            >
              <div className="item-image-container">
                <img 
                  src="/api/placeholder/300/300" 
                  alt={item}
                  className="item-image"
                />
              </div>
              <h3 className="item-title">{item}</h3>
              <span className="item-count">View Products →</span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SubcategoryPage;