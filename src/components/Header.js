import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-scroll';
import './Header.css';

const Header = ({ darkMode, setDarkMode }) => {
  return (
    <motion.header 
      className="header"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8 }}
    >
      <nav className="nav">
        <motion.div 
          className="logo"
          whileHover={{ scale: 1.1 }}
        >
          Portfolio
        </motion.div>
        
        <ul className="nav-links">
          <li>
            <Link to="hero" smooth={true} duration={500}>Home</Link>
          </li>
          <li>
            <Link to="about" smooth={true} duration={500}>About</Link>
          </li>
          <li>
            <Link to="skills" smooth={true} duration={500}>Skills</Link>
          </li>
          <li>
            <Link to="projects" smooth={true} duration={500}>Projects</Link>
          </li>
          <li>
            <Link to="contact" smooth={true} duration={500}>Contact</Link>
          </li>
        </ul>

        <motion.button 
          className="theme-toggle"
          onClick={() => setDarkMode(!darkMode)}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          {darkMode ? '☀️' : '🌙'}
        </motion.button>
      </nav>
    </motion.header>
  );
};

export default Header;