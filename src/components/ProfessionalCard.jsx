// src/components/ProfessionalCard.jsx
import { Link } from 'react-router-dom';
import { Star, MapPin, UserCircle } from 'lucide-react';
import './ProfessionalCard.css';

export const ProfessionalCard = ({ professional }) => {
  const {
    id,
    name,
    imageUrl,
    rating,
    location,
    specialty
  } = professional;

  return (
    <Link to={`/details/${id}`} className="professional-card-link">
      <div className="professional-card">
        {imageUrl ? (
          <img src={imageUrl} alt={name} className="professional-image" />
        ) : (
          <div className="professional-image-placeholder">
            <UserCircle size={40} />
          </div>
        )}
        <h3 className="professional-name">{name}</h3>
        
        {/* Meta container for rating and location */}
        <div className="professional-meta">
          <div className="meta-item rating">
            <Star size={14} fill="currentColor" />
            <span>{rating.toFixed(1)}</span>
          </div>
          <div className="meta-item location">
            <MapPin size={14} />
            <span>{location}</span>
          </div>
        </div>

        <p className="professional-specialty">{specialty}</p>
      </div>
    </Link>
  );
};