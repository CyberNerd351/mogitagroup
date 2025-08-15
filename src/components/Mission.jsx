import React from 'react';
import { FaBullseye, FaLightbulb, FaHandsHelping, FaChartLine } from 'react-icons/fa';
import './Mission.css';

const Mission = () => {
  return (
    <div className="mission-container">
      <div className="mission-header">
        <h1 className="mission-title">Our Mission</h1>
        <p className="mission-subtitle">Driving innovation, delivering excellence</p>
      </div>

      <div className="mission-content">
        <div className="mission-statement">
          <div className="mission-icon">
            <FaBullseye className="icon" />
          </div>
          <h2>Our Core Purpose</h2>
          <p>
            To revolutionize the e-commerce experience by providing seamless, secure, and 
            customer-centric solutions that empower businesses and delight consumers through 
            innovative technology and exceptional service.
          </p>
        </div>

        <div className="mission-values">
          <h2>Our Values</h2>
          <div className="values-grid">
            <div className="value-card">
              <div className="value-icon">
                <FaLightbulb className="icon" />
              </div>
              <h3>Innovation</h3>
              <p>
                We constantly push boundaries to develop cutting-edge solutions that 
                anticipate and meet the evolving needs of our customers.
              </p>
            </div>

            <div className="value-card">
              <div className="value-icon">
                <FaHandsHelping className="icon" />
              </div>
              <h3>Customer Focus</h3>
              <p>
                Our customers are at the heart of everything we do. We listen, understand, 
                and deliver solutions that exceed expectations.
              </p>
            </div>

            <div className="value-card">
              <div className="value-icon">
                <FaChartLine className="icon" />
              </div>
              <h3>Growth</h3>
              <p>
                We foster continuous improvement, both for our business and for our 
                customers, creating mutual success and long-term partnerships.
              </p>
            </div>
          </div>
        </div>

        <div className="mission-vision">
          <h2>Our Vision</h2>
          <p className="vision-statement">
            To become the leading platform for secure digital transactions in Africa, 
            transforming how businesses and consumers connect, trade, and grow together 
            in the digital economy.
          </p>
          <div className="vision-highlights">
            <div className="highlight">
              <span className="highlight-number">10M+</span>
              <span className="highlight-text">Happy Customers</span>
            </div>
            <div className="highlight">
              <span className="highlight-number">100K+</span>
              <span className="highlight-text">Business Partners</span>
            </div>
            <div className="highlight">
              <span className="highlight-number">24/7</span>
              <span className="highlight-text">Customer Support</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Mission;