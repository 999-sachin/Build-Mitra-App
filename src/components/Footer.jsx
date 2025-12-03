// src/components/Footer.jsx
import { Building2, Facebook, Twitter, Linkedin } from 'lucide-react';
import { Container, Row, Col } from 'react-bootstrap';
import { Link } from 'react-router-dom';

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <>
      <footer className="bg-dark text-white-50 py-4">
        <Container>
          <Row className="align-items-center gy-3">
            {/* --- Left Side: Brand Logo --- */}
            <Col md={6} className="text-center text-md-start">
              <Link to="/" className="text-white text-decoration-none d-flex align-items-center justify-content-center justify-content-md-start">
                <Building2 className="text-info me-2" size={24} />
                <span className="fs-5 fw-bold">BuildMitra</span>
              </Link>
            </Col>

            {/* --- Right Side: Copyright & Social Links --- */}
            <Col md={6} className="text-center text-md-end">
              <p className="small mb-0">
                &copy; {currentYear} BuildMitra. All Rights Reserved. 
                <span className="mx-1">|</span>
                Made with <span className="text-danger">❤️</span>
              </p>
              <div className="mt-2 mt-md-0 d-inline-block">
                <a href="#" aria-label="Facebook" className="text-white-50 ms-3 hov-text-white"><Facebook size={20} /></a>
                <a href="#" aria-label="Twitter" className="text-white-50 ms-3 hov-text-white"><Twitter size={20} /></a>
                <a href="#" aria-label="LinkedIn" className="text-white-50 ms-3 hov-text-white"><Linkedin size={20} /></a>
              </div>
            </Col>
          </Row>
        </Container>
      </footer>

      {/* Simple CSS for a clean hover effect */}
      <style>{`
        .hov-text-white:hover {
          color: #fff !important;
          transition: color 0.2s ease-in-out;
        }
      `}</style>
    </>
  );
};