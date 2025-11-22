import React from 'react';
import { motion } from 'framer-motion';
import './About.css';

const About = () => {
  // Temporary test image - replace with your photo path later
  const testPhoto = 'https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80';

  return (
    <section id="about" className="about">
      <div className="container">
        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="section-title"
        >
          About Me
        </motion.h2>
        
        <div className="about-content">
          <motion.div 
            className="about-text"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3>Hello! I'm Madhavi Latha</h3>
            <p>
              I'm a passionate full-stack developer with expertise in modern web technologies. 
              I love creating beautiful, functional, and user-friendly applications that make a difference.
            </p>
            <p>
              With experience in React, Node.js, and various databases, I bring ideas to life 
              through clean code and innovative solutions. I'm constantly learning and adapting 
              to new technologies to deliver the best results.
            </p>
            
            <div className="stats">
              <div className="stat">
                <h4>10+</h4>
                <p>Projects Completed</p>
              </div>
              <div className="stat">
                <h4>1+</h4>
                <p>Years Experience</p>
              </div>
              <div className="stat">
                <h4>100%</h4>
                <p>Client Satisfaction</p>
              </div>
            </div>
          </motion.div>
          
          <motion.div 
            className="about-image"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <div className="photo-container">
              <img 
                src="/images/madhavi-photo.jpg" 
                alt="Madhavi Latha" 
                className="profile-photo"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;