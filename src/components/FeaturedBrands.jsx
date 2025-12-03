// src/components/FeaturedBrands.jsx
import React from 'react';
import './FeaturedBrands.css'; // Styles for this component
import { vendors } from '../data/dataset'; // Import vendors from your dataset

export const FeaturedBrands = () => {
  return (
    <section className="brands-section-wrapper">
      <div className="brands-container">
        {/* Search button as seen in the image */}
        <button className="search-button">Search</button>
        
        {/* Horizontally scrollable list of vendors */}
        <div className="brands-scroll-container">
          {/* Map over the imported vendors array */}
          {vendors.map((vendor) => (
            <div key={vendor.id} className="brand-item">
              {/*
                * FIX: Replaced the placeholder div with an <img> tag
                * to display the actual image from the dataset.
              */}
              <img 
                src={vendor.imageUrl} 
                alt={vendor.name} 
                className="brand-logo" 
              />
              {/* Display the actual vendor name */}
              <p className="brand-name">{vendor.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};