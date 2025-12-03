import { Carousel } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import './Hero.css'; // We will use the updated CSS below

// Import your slide images
import slideImage1 from '../assets/profe.jpg';
import slideImage2 from '../assets/material.jpg';
import slideImage3 from '../assets/machines.jpg';

export const Hero = () => {
  return (
    // This container creates the rounded-corner, card-like appearance
    <div className="hero-container">
      <Carousel indicators={true} controls={false} interval={3000}>
        {/* --- SLIDE 1 --- */}
        <Carousel.Item>
          <img
            className="d-block w-100 carousel-image"
            src={slideImage1}
            alt="Hire a professional"
          />
          <Carousel.Caption className="custom-caption">
            <h1>Your One-Stop Construction Solution</h1>
            <Link to="/professionals" className="btn-custom">
              Hire a Pro
            </Link>
          </Carousel.Caption>
        </Carousel.Item>

        {/* --- SLIDE 2 --- */}
        <Carousel.Item>
          <img
            className="d-block w-100 carousel-image"
            src={slideImage2}
            alt="Find material suppliers"
          />
          <Carousel.Caption className="custom-caption">
            <h1>Find Verified Material Suppliers</h1>
            <Link to="/materials" className="btn-custom">
              Browse Materials
            </Link>
          </Carousel.Caption>
        </Carousel.Item>

        {/* --- SLIDE 3 --- */}
        <Carousel.Item>
          <img
            className="d-block w-100 carousel-image"
            src={slideImage3}
            alt="Rent heavy machinery"
          />
          <Carousel.Caption className="custom-caption">
            <h1>Rent Heavy Machinery</h1>
            <Link to="/machinery" className="btn-custom">
              View Rentals
            </Link>
          </Carousel.Caption>
        </Carousel.Item>
      </Carousel>
    </div>
  );
};