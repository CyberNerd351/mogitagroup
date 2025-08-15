import React from "react";
import { useNavigate } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa";
import './AboutUs.css';

const AboutUs = () => {
  const navigate = useNavigate();

  const handleReturn = () => {
    navigate("/");
  };

  return (
    <section className="about-us-container">
      {/* Return Button */}
      <div className="return-btn-container">
        <button className="return-btn" onClick={handleReturn}>
          <FaArrowLeft /> Return to Products
        </button>
      </div>

      <div className="about-header">
        <h1>About Mogita Group</h1>
        <p className="lead-text">
          Mogita Group is a premier provider of high-quality construction and industrial products,
          specializing in chainlink fencing, chicken mesh, aluminium products, and equipment rentals.
          With a commitment to excellence and customer satisfaction, we deliver durable solutions
          that stand the test of time. Our expertise and premium products make us the trusted choice
          for contractors, businesses, and homeowners alike.
        </p>
      </div>

      <div className="content-grid">
        <div className="story-section">
          <h2>Our Story</h2>
          <p>
            Established in 2010, Mogita Group began as a small supplier of construction materials
            with a vision to revolutionize the industry through quality and reliability. Over the years,
            we've grown into a leading distributor, serving clients across multiple sectors. Our journey
            has been marked by continuous innovation, expanding our product range to meet evolving
            market demands while maintaining our core values of integrity and exceptional service.
          </p>
          <p>
            Today, Mogita Group stands as a testament to African enterprise, combining local expertise
            with international standards to deliver products that build nations. Our success is built
            on lasting relationships with clients who trust us to provide solutions that exceed expectations.
          </p>
        </div>

        <div className="benefits-section">
          <h2>Why Choose Us?</h2>
          <ul className="benefits-list">
            <li className="benefit-item">
              <span className="benefit-icon">✓</span>
              Industry-leading product quality
            </li>
            <li className="benefit-item">
              <span className="benefit-icon">✓</span>
              Competitive pricing with volume discounts
            </li>
            <li className="benefit-item">
              <span className="benefit-icon">✓</span>
              Reliable nationwide distribution network
            </li>
            <li className="benefit-item">
              <span className="benefit-icon">✓</span>
              Expert technical support and consultation
            </li>
            <li className="benefit-item">
              <span className="benefit-icon">✓</span>
              Custom solutions for specialized projects
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;