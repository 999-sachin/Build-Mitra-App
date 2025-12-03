// src/pages/HomePage.jsx
import React from 'react';
import { Container, Row, Col, Button, Card, Carousel, Image } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { Hero } from '../components/Hero';
import { FeaturedBrands } from '../components/FeaturedBrands';
import CategoryGrid from '../components/CategoryCard';

// Sample data for our new testimonial carousel
const testimonialsData = [
  {
    id: 1,
    name: 'Sarah L.',
    title: 'Project Manager',
    quote: "Professional service, top-notch materials, and reliable machinery. BuildMitra made our project a breeze. Highly recommended!",
    image: 'https://picsum.photos/seed/person1/100/100',
  },
  {
    id: 2,
    name: 'John D.',
    title: 'Lead Contractor',
    quote: "Finding verified suppliers used to be a headache. Now, it's all streamlined in one place. This platform is a game-changer for us.",
    image: 'https://picsum.photos/seed/person2/100/100',
  },
  {
    id: 3,
    name: 'Marta K.',
    title: 'Architectural Designer',
    quote: "The quality and variety of materials available are impressive. The professionals we hired were skilled and punctual. A fantastic experience overall.",
    image: 'https://picsum.photos/seed/person3/100/100',
  },
];

const HomePage = () => {
  return (
    <>
      <Hero />
      <FeaturedBrands />
      <CategoryGrid />

      {/* --- Testimonials Section - Overlapping Text Fixed --- */}
      <section className="py-5">
        <Container>
          <h2 className="display-5 fw-bold text-center mb-5 text-white">What Our Clients Say</h2>
          
          <Carousel indicators={false} className="testimonial-carousel">
            {testimonialsData.map((testimonial) => (
              <Carousel.Item key={testimonial.id} style={{ minHeight: '320px' }}>
                {/*
                  * FIX: A wrapper div now handles all the centering, leaving the
                  * Carousel.Item component clean for the sliding mechanism to work correctly.
                */}
                <div 
                  className="d-flex flex-column justify-content-center align-items-center h-100 text-center text-white"
                  style={{ padding: '0 50px' }} // Padding is now on the inner div
                >
                  <Image 
                    src={testimonial.image} 
                    roundedCircle 
                    className="mb-4"
                    style={{ 
                      width: '80px', 
                      height: '80px', 
                      border: '3px solid #0dcaf0',
                      objectFit: 'cover' 
                    }} 
                  />
                  
                  <p className="fst-italic lead px-md-5 mb-4">"{testimonial.quote}"</p>
                  
                  <p className="fw-bold fs-5 mb-0" style={{ color: '#0dcaf0' }}>
                    — {testimonial.name} ({testimonial.title})
                  </p>
                </div>
              </Carousel.Item>
            ))}
          </Carousel>
        </Container>
      </section>
      
      {/* CSS for carousel controls */}
      <style>{`
        .testimonial-carousel .carousel-control-prev,
        .testimonial-carousel .carousel-control-next {
          z-index: 10;
        }
        .testimonial-carousel .carousel-control-prev-icon,
        .testimonial-carousel .carousel-control-next-icon {
          background-color: rgba(0, 0, 0, 0.5);
          border-radius: 50%;
          padding: 1.2rem;
        }
      `}</style>

      {/* Call to Action Section */}
      <div style={{ margin: '20px 5px 20px 5px' }}>
        <section
          className="text-white py-5" 
          style={{
            backgroundColor: 'rgba(255, 255, 255, 0.1)',
            borderRadius: '20px',
          }}
        >
          <Container className="text-center">
            <h2 className="display-6 fw-bold mb-3">Ready to Start Your Project?</h2>
            <p className="lead mb-3 mx-auto" style={{ maxWidth: '600px' }}>
              Browse materials, hire machines, or find professionals – all in one place.
            </p>
            <div className="d-grid gap-2 d-sm-flex justify-content-sm-center">
              <Button
                as={Link}
                to="/materials"
                size="lg"
                className="fw-bold px-4"
                style={{ 
                  color: 'white',
                  backgroundColor: 'rgba(255, 255, 255, 0.1)',
                  border: 'none'
                }}
              >
                Get Materials
              </Button>
              <Button as={Link} to="/professionals" size="lg" variant="outline-light" className="fw-bold px-4">
                Hire Professionals
              </Button>
            </div>
          </Container>
        </section>
      </div>
    </>
  );
};

export default HomePage;