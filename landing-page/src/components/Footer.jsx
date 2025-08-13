import React from 'react';
import logo from '../assets/cupra-logo.png';
import '../styles/Footer.css';
import { FaFacebook, FaInstagram, FaTiktok, FaXTwitter, FaYoutube, FaLinkedin } from 'react-icons/fa6';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footercontainer">
        <div className="footer-left">
          <div className="footer-logo">
            <img src={logo} alt="Cupra Logo" />
            <span className="brand">Cupra</span>
          </div>
          <p>Improve your business performance with personalized plans guided by an experienced agency committed to your success.</p>
          <p className='copyrights'>© 2025 All rights reserved by CupraAgency®</p>
        </div>

        <div className="footer-right">
          <div className="footer-column">
            <h4>Sections</h4>
            <ul>
              <li><a href="#services">Service</a></li>
              <li><a href="#clients">Clients</a></li>
              <li><a href="#about">About</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>

          <div className="footer-column">
            <h4>Social Media</h4>
            <ul className="social-icons">
              <li><a href="https://www.facebook.com/share/1CCgCy1juf/" target="_blank" rel="noreferrer"><FaFacebook /></a></li>
              <li><a href="https://www.instagram.com/cupra_agency" target="_blank" rel="noreferrer"><FaInstagram /></a></li>
              <li><a href="https://www.tiktok.com/@cupra_agency?lang=en" target="_blank" rel="noreferrer"><FaTiktok /></a></li>
              <li><a href="https://x.com/Cupra_Agency" target="_blank" rel="noreferrer"><FaXTwitter /></a></li>
              <li><a href="https://youtube.com/@cupraagency" target="_blank" rel="noreferrer"><FaYoutube /></a></li>
              <li><a href="https://www.linkedin.com/in/cupra-agency-20b259363/" target="_blank" rel="noreferrer"><FaLinkedin /></a></li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
