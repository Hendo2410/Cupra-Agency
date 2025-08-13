import React, { useEffect, useState } from 'react';
import '../styles/HeroSection.css';
import logo from '../assets/cupra-logo.png';
import arrowIcon from '../assets/arrow-icon.png';
import heroImage from '../assets/hero-laptop.jpg';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faStar, faBars, faTimes } from '@fortawesome/free-solid-svg-icons';
import { FaWhatsapp } from 'react-icons/fa';

const HeroSection = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const script = document.createElement('script');
    script.id = 'setmore_script';
    script.type = 'text/javascript';
    script.src = 'https://assets.setmore.com/integration/static/setmoreIframeLive.js';
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  const toggleMenu = () => setMenuOpen(!menuOpen);

  return (
    <div className="hero-wrapper" style={{ backgroundImage: `url(${heroImage})` }}>
      <div className="container">
        <nav className="navbar">
          <div className="logo">
            <img src={logo} alt="Cupra Logo" className="logo-icon" />
            <span className="logo-text">Cupra</span>
          </div>

          <div className="navbar-actions">
            <a
              href="https://wa.me/201044019467"
              target="_blank"
              rel="noopener noreferrer"
              className="mobile-wp"
            >
              <FaWhatsapp />
            </a>
            <div className="hamburger" onClick={toggleMenu}>
              <FontAwesomeIcon icon={menuOpen ? faTimes : faBars} />
            </div>
          </div>

          <ul className={`nav-links ${menuOpen ? 'open' : ''}`}>
            <li><a href="#services" onClick={toggleMenu}>Services</a></li>
            <li><a href="#clients" onClick={toggleMenu}>Clients</a></li>
            <li><a href="#about" onClick={toggleMenu}>About</a></li>
            <li><a href="#contact" onClick={toggleMenu}>Contact</a></li>
          </ul>

          <a
            href="https://wa.me/201044019467"
            target="_blank"
            rel="noopener noreferrer"
            className="nav-cta desktop-cta"
          >
            <FaWhatsapp className="wp-icon" />
            Get in touch
          </a>
        </nav>

        <div className="hero-content">
          <div className="text-side">
            <div className="text-wrapper">
              <p className="agency">———— Experienced Ads Agency</p>
              <h1>Stop waiting!<br />It's your path up</h1>
              <p className="description">
                Improve your business performance with personalized plans guided by an experienced agency committed to your success.
              </p>

              <div className='primary-btn'>
                <a
                  className='book-link'
                  style={{ float: 'none' }}
                  id="Setmore_button_iframe"
                  href="https://cupraagency.setmore.com"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Book a free consultation
                </a>
                <span className="arrow-circle">
                  <img src={arrowIcon} alt="arrow" />
                </span>
              </div>

              <div className="reviews">
                <div className="stars">
                  {[...Array(5)].map((_, i) => (
                    <FontAwesomeIcon icon={faStar} key={i} className="star-icon" />
                  ))}
                </div>
                <span className="review-text">100+ Positive Client Reviews</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
