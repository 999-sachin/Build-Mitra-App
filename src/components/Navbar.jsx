// src/components/Navbar.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { Navbar as BootstrapNavbar, Container, Image, Nav, NavDropdown } from 'react-bootstrap';
import logo from '../assets/logo.jpg'; // Make sure this path is correct
import profileImage from '../assets/profile.png'; // Make sure this path is correct

// Import the custom CSS file you will create next
import './Navbar.css';

// The links that will appear inside the dropdown
const navLinks = [
  { to: '/', text: 'Home' },
  { to: '/materials', text: 'Materials' },
  { to: '/machines', text: 'Machines' },
  { to: '/professionals', text: 'Professionals' },
];

export const Navbar = () => {
  return (
    // This wrapper helps to center the custom pill navbar
    <div className="navbar-wrapper">
      <BootstrapNavbar variant="dark" className="custom-navbar-pill">
        <Container fluid className="d-flex justify-content-between align-items-center p-0">
          
          {/* Brand Logo and Name */}
          <BootstrapNavbar.Brand as={Link} to="/" className="d-flex align-items-center text-decoration-none">
            <Image className="navbar-img" src={logo} alt="BuildMitra Logo" height="40" roundedCircle />
            <span className="fs-4 fw-bold text-white ms-3">BuildMitra</span>
          </BootstrapNavbar.Brand>

          {/* Profile Dropdown */}
          <Nav>
            <NavDropdown
              title={
                <Image src={profileImage} alt="Profile" roundedCircle height="40" />
              }
              id="profile-nav-dropdown"
              align="end" // Aligns the dropdown menu to the right
            >
              {/* Generate links from the array */}
              {navLinks.map((link) => (
                <NavDropdown.Item key={link.to} as={Link} to={link.to}>
                  {link.text}
                </NavDropdown.Item>
              ))}
              
              <NavDropdown.Divider />
              
              <NavDropdown.Item as={Link} to="/logout">
                Logout
              </NavDropdown.Item>
            </NavDropdown>
          </Nav>
          
        </Container>
      </BootstrapNavbar>
    </div>
  );
};