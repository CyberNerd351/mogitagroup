import React from 'react';
import { Link } from 'react-router-dom';
import { FaShieldAlt, FaLock, FaUserShield, FaDatabase } from 'react-icons/fa';
import './PrivacyPolicy.css';

const PrivacyPolicy = () => {
  return (
    <div className="privacy-container">
      <div className="privacy-header">
        <h1><FaShieldAlt className="policy-icon" /> Privacy Policy</h1>
        <p className="last-updated">Last Updated: {new Date().toLocaleDateString()}</p>
      </div>

      <div className="privacy-content">
        <section className="policy-section">
          <div className="section-header">
            <h2><FaLock className="section-icon" /> Introduction</h2>
          </div>
          <p>
            Mogita Group is committed to protecting your privacy. This Privacy Policy 
            explains how we collect, use, disclose, and safeguard your information when you visit our website 
            or use our services. Please read this policy carefully. If you do not agree with the terms of this 
            privacy policy, please do not access the site.
          </p>
        </section>

        <section className="policy-section">
          <div className="section-header">
            <h2><FaDatabase className="section-icon" /> Information We Collect</h2>
          </div>
          <p>
            We may collect information about you in a variety of ways. The information we may collect includes:
          </p>
          <ul className="policy-list">
            <li><strong>Personal Data:</strong> Name, email address, phone number, and other contact information you voluntarily provide.</li>
            <li><strong>Payment Information:</strong> Credit card details and transaction history for purchases.</li>
            <li><strong>Technical Data:</strong> IP address, browser type, operating system, and usage details.</li>
            <li><strong>Cookies:</strong> We use cookies to enhance your experience on our site.</li>
          </ul>
        </section>

        <section className="policy-section">
          <div className="section-header">
            <h2><FaUserShield className="section-icon" /> How We Use Your Information</h2>
          </div>
          <p>
            We use the information we collect in various ways, including to:
          </p>
          <ul className="policy-list">
            <li>Provide, operate, and maintain our website and services</li>
            <li>Improve, personalize, and expand our website and services</li>
            <li>Understand and analyze how you use our website</li>
            <li>Develop new products, services, features, and functionality</li>
            <li>Process your transactions and manage your orders</li>
            <li>Send you emails and other communications</li>
            <li>Find and prevent fraud</li>
          </ul>
        </section>

        <section className="policy-section">
          <div className="section-header">
            <h2><FaShieldAlt className="section-icon" /> Data Security</h2>
          </div>
          <p>
            We implement appropriate technical and organizational measures to protect the security of your personal 
            information. However, please remember that no method of transmission over the Internet or method of 
            electronic storage is 100% secure. While we strive to use commercially acceptable means to protect 
            your personal information, we cannot guarantee its absolute security.
          </p>
        </section>

        <section className="policy-section">
          <div className="section-header">
            <h2><FaLock className="section-icon" /> Your Data Protection Rights</h2>
          </div>
          <p>
            Depending on your location, you may have the following rights regarding your personal data:
          </p>
          <ul className="policy-list">
            <li>The right to access, update or delete your information</li>
            <li>The right of rectification if your information is inaccurate</li>
            <li>The right to object to our processing of your personal data</li>
            <li>The right to request restriction of processing your personal information</li>
            <li>The right to data portability</li>
            <li>The right to withdraw consent</li>
          </ul>
        </section>

        <section className="policy-section">
          <div className="section-header">
            <h2><FaDatabase className="section-icon" /> Changes to This Privacy Policy</h2>
          </div>
          <p>
            We may update our Privacy Policy from time to time. We will notify you of any changes by posting the 
            new Privacy Policy on this page and updating the "Last Updated" date. You are advised to review this 
            Privacy Policy periodically for any changes.
          </p>
        </section>

        <section className="contact-section">
          <h3>Contact Us</h3>
          <p>
            If you have any questions about this Privacy Policy, please contact us:
          </p>
          <ul className="contact-methods">
            <li>Email: <Link to="mailto:privacy@mogitagroup.com">privacy@mogitagroup.com</Link></li>
            <li>Phone: +254 700 123 456</li>
            <li>Address: Mogita Plaza, 5th Floor, Nairobi, Kenya</li>
          </ul>
        </section>
      </div>
    </div>
  );
};

export default PrivacyPolicy;