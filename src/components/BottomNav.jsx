// src/components/BottomNav.jsx
import { NavLink } from 'react-router-dom';
import { Home, HardHat, Wrench, Users } from 'lucide-react';
import './BottomNav.css';

const navLinks = [
  { to: '/', text: 'Home', icon: <Home size={24} /> },
  { to: '/materials', text: 'Materials', icon: <HardHat size={24} /> },
  { to: '/machines', text: 'Machines', icon: <Wrench size={24} /> },
  { to: '/professionals', text: 'Professionals', icon: <Users size={24} /> },
];

export const BottomNav = () => {
  return (
    <nav className="bottom-nav">
      <div className="bottom-nav-container">
        {navLinks.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className="bottom-nav-item"
            // The 'end' prop ensures the Home link is only active on the exact root path
            end={link.to === '/'}
          >
            <div className="bottom-nav-icon">{link.icon}</div>
            <span className="bottom-nav-text">{link.text}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  );
};