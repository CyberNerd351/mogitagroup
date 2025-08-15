import React from 'react';
import { FaTruck, FaGlobeAfrica, FaWarehouse, FaShippingFast, FaMapMarkerAlt, FaPhoneAlt } from 'react-icons/fa';
import { MdLocalShipping, MdSupportAgent } from 'react-icons/md';
import './ShippingInfo.css';

const ShippingInfo = () => {
  return (
    <div className="shipping-container">
      <div className="shipping-header">
        <h1 className="shipping-title">Mogita Group Shipping Information</h1>
        <p className="shipping-subtitle">Reliable delivery solutions across Africa</p>
      </div>

      <div className="shipping-content">
        <div className="shipping-highlights">
          <div className="highlight-card">
            <div className="highlight-icon">
              <FaShippingFast className="icon" />
            </div>
            <h3>Fast Delivery</h3>
            <p>Express shipping options available for urgent orders</p>
          </div>

          <div className="highlight-card">
            <div className="highlight-icon">
              <FaGlobeAfrica className="icon" />
            </div>
            <h3>Pan-African Coverage</h3>
            <p>We deliver to all major African countries and cities</p>
          </div>

          <div className="highlight-card">
            <div className="highlight-icon">
              <FaWarehouse className="icon" />
            </div>
            <h3>Warehouse Network</h3>
            <p>Strategic locations for faster regional deliveries</p>
          </div>
        </div>

        <div className="shipping-details">
          <div className="shipping-section">
            <div className="section-header">
              <FaTruck className="section-icon" />
              <h2>Our Shipping Services</h2>
            </div>
            <div className="services-grid">
              <div className="service-card">
                <div className="service-icon">
                  <MdLocalShipping className="icon" />
                </div>
                <div className="service-content">
                  <h3>Standard Shipping</h3>
                  <ul>
                    <li>3-7 business days delivery</li>
                    <li>Trackable with SMS updates</li>
                    <li>Affordable rates</li>
                  </ul>
                </div>
              </div>

              <div className="service-card">
                <div className="service-icon">
                  <FaShippingFast className="icon" />
                </div>
                <div className="service-content">
                  <h3>Express Shipping</h3>
                  <ul>
                    <li>1-3 business days delivery</li>
                    <li>Priority handling</li>
                    <li>Real-time tracking</li>
                  </ul>
                </div>
              </div>

              <div className="service-card">
                <div className="service-icon">
                  <FaWarehouse className="icon" />
                </div>
                <div className="service-content">
                  <h3>Bulk & Corporate</h3>
                  <ul>
                    <li>Custom solutions for businesses</li>
                    <li>Dedicated account manager</li>
                    <li>Volume discounts</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <div className="shipping-section">
            <div className="section-header">
              <FaMapMarkerAlt className="section-icon" />
              <h2>Delivery Areas & Rates</h2>
            </div>
            <div className="rates-table">
              <div className="table-header">
                <div className="header-cell">Region</div>
                <div className="header-cell">Standard (3-7 days)</div>
                <div className="header-cell">Express (1-3 days)</div>
              </div>
              
              <div className="table-row">
                <div className="row-cell">East Africa</div>
                <div className="row-cell">$5.99 - $9.99</div>
                <div className="row-cell">$12.99 - $19.99</div>
              </div>
              
              <div className="table-row">
                <div className="row-cell">West Africa</div>
                <div className="row-cell">$7.99 - $12.99</div>
                <div className="row-cell">$15.99 - $24.99</div>
              </div>
              
              <div className="table-row">
                <div className="row-cell">Southern Africa</div>
                <div className="row-cell">$6.99 - $11.99</div>
                <div className="row-cell">$14.99 - $22.99</div>
              </div>
              
              <div className="table-row">
                <div className="row-cell">North Africa</div>
                <div className="row-cell">$8.99 - $14.99</div>
                <div className="row-cell">$17.99 - $27.99</div>
              </div>
            </div>
            <p className="note">* Rates vary based on package weight and dimensions</p>
          </div>

          <div className="shipping-section">
            <div className="section-header">
              <MdSupportAgent className="section-icon" />
              <h2>Order Processing & Tracking</h2>
            </div>
            <div className="process-steps">
              <div className="step">
                <div className="step-number">1</div>
                <div className="step-content">
                  <h3>Order Processing</h3>
                  <p>Orders placed before 2pm EAT are processed same day (Mon-Fri)</p>
                </div>
              </div>
              
              <div className="step">
                <div className="step-number">2</div>
                <div className="step-content">
                  <h3>Dispatch</h3>
                  <p>Items are dispatched within 24 hours of order confirmation</p>
                </div>
              </div>
              
              <div className="step">
                <div className="step-number">3</div>
                <div className="step-content">
                  <h3>Tracking</h3>
                  <p>You'll receive tracking information via email and SMS</p>
                </div>
              </div>
              
              <div className="step">
                <div className="step-number">4</div>
                <div className="step-content">
                  <h3>Delivery</h3>
                  <p>Our delivery team will contact you before arrival</p>
                </div>
              </div>
            </div>
          </div>

          <div className="shipping-section faq">
            <h2>Frequently Asked Questions</h2>
            <div className="faq-item">
              <h3>How do I check my order status?</h3>
              <p>You can track your order using the tracking number sent to your email or through your Mogita Group account dashboard.</p>
            </div>
            
            <div className="faq-item">
              <h3>What if I'm not available during delivery?</h3>
              <p>Our courier will attempt delivery twice. After that, your package will be held at the nearest pickup location for 5 days.</p>
            </div>
            
            <div className="faq-item">
              <h3>Do you offer international shipping?</h3>
              <p>Yes, we ship to all African countries. Contact our support team for specific international rates.</p>
            </div>
          </div>
        </div>

        <div className="contact-section">
          <h2>Need Shipping Assistance?</h2>
          <p>
            Our logistics team is available to help with any shipping inquiries.
            <br />
            Call us at <span className="highlight"><FaPhoneAlt /> +254 700 123 456</span> or email <span className="highlight">logistics@mogitagroup.com</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default ShippingInfo;