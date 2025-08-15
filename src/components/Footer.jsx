import React from 'react';
import { Link } from 'react-router-dom';
import { FaFacebook, FaTwitter, FaLinkedin, FaInstagram, FaPhone, FaEnvelope, FaMapMarkerAlt, FaClock } from 'react-icons/fa';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer-container">
      <div className="footer-content">
        {/* Company Info */}
        <div className="footer-section">
          <div className="footer-logo">
            <span className="logo-main">MOGITA</span>
            <span className="logo-accent">Group</span>
          </div>
          <p className="footer-description">
            Leading provider of high-quality construction and industrial products, 
            specializing in chainlink fencing, chicken mesh, aluminium products, 
            and equipment rentals.
          </p>
          <div className="social-links">
            <a href="https://facebook.com/mogitagroup" target="_blank" rel="noopener noreferrer">
              <FaFacebook />
            </a>
            <a href="https://twitter.com/mogitagroup" target="_blank" rel="noopener noreferrer">
              <FaTwitter />
            </a>
            <a href="https://linkedin.com/company/mogitagroup" target="_blank" rel="noopener noreferrer">
              <FaLinkedin />
            </a>
            <a href="https://instagram.com/mogitagroup" target="_blank" rel="noopener noreferrer">
              <FaInstagram />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="footer-section">
          <h3 className="footer-heading">Quick Links</h3>
          <ul className="footer-links">
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/AboutUs">About Us</Link>
            </li>
            <li>
              <Link to="/">Our Products</Link>
            </li>
            <li>
              <Link to="/faqs">FAQs</Link>
            </li>
            <li>
              <Link to="/ContactSupport">Contact Support</Link>
            </li>
          </ul>
        </div>

        {/* Products */}
        <div className="footer-section">
          <h3 className="footer-heading">Our Products</h3>
          <ul className="footer-links">
            <li>
              <Link to="">Chainlink Fencing</Link>
            </li>
            <li>
              <Link to="">Chicken Mesh</Link>
            </li>
            <li>
              <Link to="">Aluminium Products</Link>
            </li>
            <li>
              <Link to="">Equipment Rentals</Link>
            </li>
            <li>
              {/* <Link to="">Special Orders</Link> */}
            </li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="footer-section">
          <h3 className="footer-heading">Contact Us</h3>
          <ul className="contact-info">
            <li>
              <FaPhone className="contact-icon" />
              <span>+254 700 123 456</span>
            </li>
            <li>
              <FaEnvelope className="contact-icon" />
              <span>info@mogitagroup.com</span>
            </li>
            <li>
              <FaMapMarkerAlt className="contact-icon" />
              <span>Mogita Plaza, 5th Floor, Nairobi, Kenya</span>
            </li>
            <li>
              <FaClock className="contact-icon" />
              <span>Mon-Fri: 8:00 AM - 5:00 PM</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Copyright */}
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Mogita Group. All Rights Reserved.</p>
        <div className="legal-links">
          <Link to="/privacypolicy">Privacy Policy</Link>
          <Link to="/termsofservice">Terms of Service</Link>
          <Link to="/sitemap">Sitemap</Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;