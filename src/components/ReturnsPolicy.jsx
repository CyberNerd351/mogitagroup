import React from 'react';
import { FaExchangeAlt, FaClock, FaBoxOpen, FaMoneyBillWave, FaShieldAlt } from 'react-icons/fa';
import './ReturnsPolicy.css';

const ReturnsPolicy = () => {
  return (
    <div className="returns-container">
      <div className="returns-header">
        <h1 className="returns-title">Returns & Refunds Policy</h1>
        <p className="returns-subtitle">Hassle-free returns for your peace of mind</p>
      </div>

      <div className="returns-content">
        <div className="policy-highlights">
          <div className="highlight-card">
            <div className="highlight-icon">
              <FaClock className="icon" />
            </div>
            <h3>30-Day Returns</h3>
            <p>You have 30 days to return an item from the date you received it</p>
          </div>

          <div className="highlight-card">
            <div className="highlight-icon">
              <FaExchangeAlt className="icon" />
            </div>
            <h3>Easy Exchanges</h3>
            <p>Prefer a different size or color? We'll exchange it for free</p>
          </div>

          <div className="highlight-card">
            <div className="highlight-icon">
              <FaMoneyBillWave className="icon" />
            </div>
            <h3>Full Refunds</h3>
            <p>Get your money back if the item isn't right for you</p>
          </div>
        </div>

        <div className="policy-details">
          <div className="policy-section">
            <div className="section-header">
              <FaShieldAlt className="section-icon" />
              <h2>Our Return Promise</h2>
            </div>
            <p>
              We want you to be completely satisfied with your purchase. If you're not happy with your order,
              we'll make it right. Our returns policy is designed to be simple, fair, and customer-friendly.
            </p>
          </div>

          <div className="policy-section">
            <div className="section-header">
              <FaBoxOpen className="section-icon" />
              <h2>How to Return an Item</h2>
            </div>
            <ol className="steps-list">
              <li>
                <span className="step-number">1</span>
                <span className="step-text">Initiate your return through our online portal within 30 days</span>
              </li>
              <li>
                <span className="step-number">2</span>
                <span className="step-text">Pack the item in its original packaging with all tags attached</span>
              </li>
              <li>
                <span className="step-number">3</span>
                <span className="step-text">Attach the prepaid return label we provide</span>
              </li>
              <li>
                <span className="step-number">4</span>
                <span className="step-text">Drop off at any authorized shipping location</span>
              </li>
              <li>
                <span className="step-number">5</span>
                <span className="step-text">Receive your refund or exchange within 5-7 business days</span>
              </li>
            </ol>
          </div>

          <div className="policy-section conditions">
            <h2>Conditions for Returns</h2>
            <ul className="conditions-list">
              <li>Items must be unused, unworn, and in original condition with tags attached</li>
              <li>Original proof of purchase is required</li>
              <li>Certain items like perishables or personalized products are final sale</li>
              <li>Return shipping is free for defective or incorrect items</li>
            </ul>
          </div>

          <div className="policy-section refunds">
            <h2>Refund Process</h2>
            <div className="refund-timeline">
              <div className="timeline-item">
                <div className="timeline-dot"></div>
                <div className="timeline-content">
                  <h4>Return Received</h4>
                  <p>We process returns within 1-2 business days of receipt</p>
                </div>
              </div>
              <div className="timeline-item">
                <div className="timeline-dot"></div>
                <div className="timeline-content">
                  <h4>Inspection</h4>
                  <p>Our quality team verifies the item meets return conditions</p>
                </div>
              </div>
              <div className="timeline-item">
                <div className="timeline-dot"></div>
                <div className="timeline-content">
                  <h4>Refund Issued</h4>
                  <p>Refunds are processed to your original payment method</p>
                </div>
              </div>
            </div>
            <p className="refund-note">
              * Refunds may take 3-10 business days to appear in your account depending on your bank
            </p>
          </div>
        </div>

        <div className="contact-support">
          <h2>Need Help With a Return?</h2>
          <p>
            Our customer service team is happy to assist with any questions about returns or exchanges.
            Contact us at <span className="highlight">support@mogitagroup.com</span> or call <span className="highlight">+254 700 123 456</span>.
          </p>
        </div>
      </div>
    </div>
  );
};

export default ReturnsPolicy;