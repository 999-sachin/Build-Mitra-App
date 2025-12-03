// src/components/VendorCard.jsx
import { Link } from 'react-router-dom';
import { BadgeCheck, UserCircle } from 'lucide-react'; // Using lucide-react for icons

export const VendorCard = ({ item }) => {
  const {
    id,
    name,
    imageUrl,
    verified,
    subcategory,
    description,
    rating,
    reviewCount,
    location
  } = item;

  const linkTo = `/details/${id}`;

  return (
    <Link to={linkTo} className="text-decoration-none h-100">
      <div 
        className="p-3 rounded-4 h-100 d-flex justify-content-between align-items-center gap-3" 
        style={{ backgroundColor: 'rgba(255, 255, 255, 0.05)' }}
      >
        {/* --- LEFT SIDE: All Text Content --- */}
        <div className="d-flex flex-column text-white flex-grow-1">
          
          {/* Top Row for Name and Verified Badge */}
          <div className="d-flex justify-content-between align-items-start mb-1">
            <h5 className="fw-bold mb-0 me-2">{name} {verified && <BadgeCheck size={20} className="flex-shrink-0" style={{ color: '#ccbe00ff' }} />}</h5>
            {/* The verified icon is pushed to the far right of the text block */}
           
          </div>

          {/* Rating */}
          <p className="mb-1" style={{ color: '#a3d9a5ff', fontSize: '0.9rem' }}>
            {rating.toFixed(1)} ({reviewCount} reviews)
          </p>
          
          {/* Location */}
          <p className="small text-50 mb-1"style={{ color: '#c4c4c4ff', fontSize: '0.9rem' }}>{location}</p>
          
          {/* Subcategory */}
          <p className="small text-50 mb-2 "style={{ color: '#e29696f8', fontSize: '1rem' }}>{subcategory}</p>
          
          {/* Description */}
          <p className="small text-white-50 lh-sm mb-0">
            {description.length > 80 ? `${description.substring(0, 80)}...` : description}
          </p>
        </div>

        {/* --- RIGHT SIDE: Image or Fallback Icon --- */}
        <div className="flex-shrink-0">
          {imageUrl ? (
            <img 
              src={imageUrl} 
              alt={name}
              style={{ 
                width: '80px', 
                height: '80px', 
                borderRadius: '15px', // Rounded corners, not a full circle
                objectFit: 'cover',
                backgroundColor: '#343a40' // Dark placeholder color
              }} 
            />
          ) : (
            // This is the fallback that shows if 'imageUrl' is missing or broken
            <div 
              className="d-flex align-items-center justify-content-center"
              style={{
                width: '80px',
                height: '80px',
                borderRadius: '15px',
                backgroundColor: 'rgba(255, 255, 255, 0.1)'
              }}
            >
              <UserCircle size={40} className="text-white-50" />
            </div>
          )}
        </div>
      </div>
    </Link>
  );
};