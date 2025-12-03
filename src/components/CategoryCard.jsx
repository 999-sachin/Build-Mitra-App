import React from 'react';
import { Link } from 'react-router-dom';
import { HardHat, Wrench, Users } from 'lucide-react'; // Import icons
import './CategoryGrid.css';

const CategoryGrid = () => {
  return (
    <section className="category-grid-section">
      <div className="container">
        <h2 className="category-section-title">Explore Our Categories</h2>
        <div className="category-grid">
          {/* Materials Card with Icon */}
          <Link to="/materials" className="category-card card-materials">
            <HardHat size={48} className="category-icon" />
            <span>Materials</span>
          </Link>

          {/* Machines Card with Icon */}
          <Link to="/machines" className="category-card card-machines">
            <Wrench size={48} className="category-icon" />
            <span>Machines</span>
          </Link>

          {/* Professionals Card with Icon */}
          <Link to="/professionals" className="category-card card-professionals">
            <Users size={48} className="category-icon" />
            <span>Professionals</span>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default CategoryGrid;