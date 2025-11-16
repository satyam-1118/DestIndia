import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { getCategoryBySlug, getBreadcrumbItems } from '../../data/categories';
import LoadingSpinner from '../../common/LoadingSpinner';
import ErrorMessage from '../../common/ErrorPage';
import './CategoryPage.css';

const CategoryPage = () => {
  const { categorySlug } = useParams();
  const category = getCategoryBySlug(categorySlug);

  if (!category) {
    return <Navigate to="/404" replace />; // Redirect to 404 page if category not found
  }

  const breadcrumbItems = getBreadcrumbItems(categorySlug);

  return (
    <div className="category-page">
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

      <h1 className="category-title">{category.title}</h1>

      <div className="subcategories-grid">
        {category.subcategories.map((subcategory, index) => (
          <div key={index} className="subcategory-section">
            <h2 className="subcategory-title">{subcategory.title}</h2>
            <ul className="subcategory-items">
              {subcategory.items.map((item, itemIndex) => (
                <li key={itemIndex}>
                  <Link 
                    to={`/category/${categorySlug}/${subcategory.slug}/${item.slug}`}
                    className="subcategory-link"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CategoryPage;