import React from "react";
import { useNavigate } from "react-router-dom";
import { FaArrowLeft, FaShieldAlt, FaLock, FaUserCheck, FaHandshake } from "react-icons/fa";
import "./TermsOfService.css"; // Import the CSS file

const TermsOfService = () => {
  const navigate = useNavigate();

  const handleReturn = () => {
    navigate("/");
  };

  return (
    <section className="terms-container">
      {/* Return Button */}
      <div className="terms-return-btn">
        <button onClick={handleReturn} className="terms-back-button">
          <FaArrowLeft className="terms-btn-icon" /> Return to Home
        </button>
      </div>

      <div className="terms-header">
        <h1 className="terms-title">
          <FaShieldAlt className="terms-title-icon" />
          Mogita Group Terms of Service
        </h1>
        <p className="terms-update-date">
          Last Updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
        </p>
      </div>

      <div className="terms-content">
        <div className="terms-section-card intro-card">
          <div className="terms-card-header">
            <h2 className="terms-section-title"><FaLock className="terms-section-icon" /> Introduction</h2>
          </div>
          <div className="terms-card-body">
            <p>
              Welcome to Mogita Group. These Terms of Service ("Terms") govern your access to and use of our 
              websites, services, and applications (collectively, the "Services"). By accessing or using our 
              Services, you agree to be bound by these Terms and our Privacy Policy.
            </p>
          </div>
        </div>

        <div className="terms-section-card responsibilities-card">
          <div className="terms-card-header">
            <h2 className="terms-section-title"><FaUserCheck className="terms-section-icon" /> User Responsibilities</h2>
          </div>
          <div className="terms-card-body">
            <h3 className="terms-subsection-title">1. Account Creation</h3>
            <p>
              You may be required to create an account to access certain features. You agree to provide 
              accurate information and keep your account secure.
            </p>
            
            <h3 className="terms-subsection-title">2. Acceptable Use</h3>
            <p>
              You agree not to misuse our Services or help others do so. This includes:
            </p>
            <ul className="terms-list">
              <li className="terms-list-item">Violating laws or infringing on others' rights</li>
              <li className="terms-list-item">Attempting to access services without authorization</li>
              <li className="terms-list-item">Distributing viruses or malicious code</li>
              <li className="terms-list-item">Spamming or harassing others</li>
            </ul>
          </div>
        </div>

        <div className="terms-section-card ip-card">
          <div className="terms-card-header">
            <h2 className="terms-section-title"><FaHandshake className="terms-section-icon" /> Intellectual Property</h2>
          </div>
          <div className="terms-card-body">
            <p>
              All content included in our Services, such as text, graphics, logos, images, and software, 
              is the property of Mogita Group or its licensors and protected by copyright and other laws.
            </p>
            <p>
              You may not use our trademarks without prior written permission. You retain ownership of any 
              content you submit, but grant us a license to use it in connection with our Services.
            </p>
          </div>
        </div>

        <div className="terms-section-card disclaimer-card">
          <div className="terms-card-header">
            <h2 className="terms-section-title"><FaShieldAlt className="terms-section-icon" /> Disclaimers & Limitations</h2>
          </div>
          <div className="terms-card-body">
            <h3 className="terms-subsection-title">1. Service Availability</h3>
            <p>
              Our Services are provided "as is" without warranties of any kind. We do not guarantee that 
              the Services will be uninterrupted or error-free.
            </p>
            
            <h3 className="terms-subsection-title">2. Limitation of Liability</h3>
            <p>
              Mogita Group will not be liable for any indirect, incidental, special, or consequential 
              damages resulting from your use of our Services.
            </p>
          </div>
        </div>

        <div className="terms-section-card general-card">
          <div className="terms-card-header">
            <h2 className="terms-section-title">General Provisions</h2>
          </div>
          <div className="terms-card-body">
            <h3 className="terms-subsection-title">1. Changes to Terms</h3>
            <p>
              We may modify these Terms at any time. We'll notify you of significant changes, and continued 
              use of our Services constitutes acceptance of the new Terms.
            </p>
            
            <h3 className="terms-subsection-title">2. Governing Law</h3>
            <p>
              These Terms shall be governed by the laws of the jurisdiction where Mogita Group is 
              headquartered, without regard to conflict of law principles.
            </p>
            
            <h3 className="terms-subsection-title">3. Contact Information</h3>
            <p>
              For questions about these Terms, please contact us at <a href="mailto:legal@mogitagroup.com" className="terms-contact-link">legal@mogitagroup.com</a>.
            </p>
          </div>
        </div>

        <div className="terms-acknowledgement">
          <p>
            By using our Services, you acknowledge that you have read, understood, and agree to be bound 
            by these Terms of Service.
          </p>
        </div>
      </div>
    </section>
  );
};

export default TermsOfService;