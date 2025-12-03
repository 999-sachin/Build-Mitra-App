// src/pages/DetailsPage.jsx
import { useParams, Link } from 'react-router-dom';
import { vendors, professionals } from '../data/dataset';
import NotFoundPage from './NotFoundPage';
import { Star, Phone, Mail, MessageCircle } from 'lucide-react';
import './DetailsPage.css'; // Import the new custom CSS

// Helper function to format phone number for WhatsApp link
const formatPhoneNumberForWhatsApp = (phone) => {
  // Removes all non-digit characters from the string
  return phone.replace(/[^0-9]/g, '');
};

const DetailsPage = () => {
  const { id } = useParams();

  const allItems = [...vendors, ...professionals];
  const item = allItems.find(i => i.id === id);

  if (!item) return <NotFoundPage />;

  const isProfessional = 'specialty' in item;

  const relatedItems = allItems.filter(related =>
    (related.id !== item.id) &&
    (isProfessional ? related.specialty === item.specialty : related.subcategory === item.subcategory)
  ).slice(0, 5); // Show up to 5 related items

  return (
    <div className="details-page-wrapper">
      {/* Main Details Card */}
      <div className="details-card">
        <header className="details-header">
          <img src={item.imageUrl} alt={item.name} className="details-image" />
          <div className="details-info-wrapper">
            <h1>{item.name}</h1>
            <p className="rating-reviews">
              <Star size={16} className="rating-star" fill="currentColor" />
              {item.rating.toFixed(1)} ({item.reviewCount} reviews)
            </p>
            <p className="location">{item.location}</p>
            <p className="specialty">{isProfessional ? item.specialty : item.subcategory}</p>
          </div>
        </header>

        <section className="details-section">
          <h2>About</h2>
          <p>{item.description}</p>
        </section>

        <section className="details-section">
          <h2>Contact Information</h2>
          <div className="contact-item">
            <Phone size={18} />
            <a href={`tel:${item.phone}`}>{item.phone}</a>
          </div>
          <div className="contact-item">
            <Mail size={18} />
            <a href={`mailto:${item.email}`}>{item.email}</a>
          </div>
        </section>

        {/* Action Buttons */}
        <div className="action-buttons">
          <a href={`tel:${item.phone}`} className="btn">
            <Phone size={20} />
            <span>Call</span>
          </a>
          <a
            href={`https://wa.me/${formatPhoneNumberForWhatsApp(item.phone)}`}
            className="btn"
            target="_blank"
            rel="noopener noreferrer"
          >
            <MessageCircle size={20} />
            <span>Chat</span>
          </a>
        </div>
      </div>

      {/* Related Section */}
      {relatedItems.length > 0 && (
        <section className="related-section">
          <h2>Related</h2>
          <div className="related-scroll-container">
            {relatedItems.map(related => (
              <Link key={related.id} to={`/details/${related.id}`} className="related-card">
                <img src={related.imageUrl} alt={related.name} />
                <div className="name">{related.name}</div>
                <p className="rating-it">
                  <Star size={16} className="rating" fill="currentColor" />
                  {related.rating}{", "}
                {related.location.split(',')[0]}
                </p>



                {/* <div className="specialty">{'specialty' in related ? related.specialty : related.subcategory}</div> */}

              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default DetailsPage;