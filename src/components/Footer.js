import React from 'react';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-text">
            <p>&copy; {currentYear} Madhavi Latha. All rights reserved.</p>
            <p>Built with React & lots of ☕</p>
          </div>
          
          <div className="footer-links">
            <a href="#hero">Home</a>
            <a href="#about">About</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Contact</a>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>Designed and developed with ❤️ by Madhavi Latha</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;