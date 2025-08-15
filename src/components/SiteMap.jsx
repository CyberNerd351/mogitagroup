import React from "react";
import { useNavigate } from "react-router-dom";
import './SiteMap.css'
import { 
  FaHome, 
  FaShoppingBag, 
  FaInfoCircle, 
  FaEnvelope, 
  FaShieldAlt,
  FaUser,
  FaQuestionCircle,
  FaMapMarkerAlt,
  FaPhone,
  FaChevronRight
} from "react-icons/fa";

const SiteMap = () => {
  const navigate = useNavigate();

  const handleNavigation = (path) => {
    navigate(path);
  };

  // Site map data organized by categories
  const siteMapData = [
    {
      title: "Main Pages",
      icon: <FaHome className="sitemap-icon" />,
      links: [
        { name: "Home", path: "/", icon: <FaChevronRight className="link-arrow" /> },
        { name: "Products", path: "/", icon: <FaChevronRight className="link-arrow" /> },
        // { name: "Featured Collections", path: "/collections", icon: <FaChevronRight className="link-arrow" /> },
        // { name: "New Arrivals", path: "/new-arrivals", icon: <FaChevronRight className="link-arrow" /> }
      ]
    },
    {
      title: "Company Information",
      icon: <FaInfoCircle className="sitemap-icon" />,
      links: [
        { name: "About Us", path: "/aboutus", icon: <FaChevronRight className="link-arrow" /> },
        { name: "Our Mission", path: "/mission", icon: <FaChevronRight className="link-arrow" /> },
        // { name: "Careers", path: "/careers", icon: <FaChevronRight className="link-arrow" /> },
        // { name: "Press Center", path: "/press", icon: <FaChevronRight className="link-arrow" /> }
      ]
    },
    {
      title: "Customer Service",
      icon: <FaUser className="sitemap-icon" />,
      links: [
        { name: "Contact Us", path: "/contactsupport", icon: <FaChevronRight className="link-arrow" /> },
        { name: "FAQs", path: "/faqs", icon: <FaChevronRight className="link-arrow" /> },
        { name: "Shipping Info", path: "/shippinginfo", icon: <FaChevronRight className="link-arrow" /> },
        { name: "Returns Policy", path: "/returnspolicy", icon: <FaChevronRight className="link-arrow" /> }
      ]
    },
    {
      title: "Legal",
      icon: <FaShieldAlt className="sitemap-icon" />,
      links: [
        { name: "Terms of Service", path: "/termsofservice", icon: <FaChevronRight className="link-arrow" /> },
        { name: "Privacy Policy", path: "/privacypolicy", icon: <FaChevronRight className="link-arrow" /> },
        // { name: "Cookie Policy", path: "/cookies", icon: <FaChevronRight className="link-arrow" /> },
        // { name: "Accessibility", path: "/accessibility", icon: <FaChevronRight className="link-arrow" /> }
      ]
    }
  ];

  return (
    <div className="sitemap-container">
      <div className="sitemap-header">
        <h1 className="sitemap-title">
          <FaMapMarkerAlt className="title-icon" /> Mogita Group Site Map
        </h1>
        <p className="sitemap-subtitle">
          Explore all sections of our website from one convenient location
        </p>
      </div>

      <div className="sitemap-grid">
        {siteMapData.map((section, index) => (
          <div key={index} className="sitemap-card">
            <div className="card-header">
              <div className="header-icon">{section.icon}</div>
              <h2 className="card-title">{section.title}</h2>
            </div>
            <ul className="sitemap-links">
              {section.links.map((link, linkIndex) => (
                <li key={linkIndex} className="sitemap-link-item">
                  <button 
                    onClick={() => handleNavigation(link.path)} 
                    className="sitemap-link"
                  >
                    <span className="link-text">{link.name}</span>
                    {link.icon}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="sitemap-contact-info">
        <h3 className="contact-title">
          <FaPhone className="contact-icon" /> Need Immediate Assistance?
        </h3>
        <div className="contact-methods">
          <div className="contact-method">
            <FaPhone className="method-icon" />
            <span>+1 (800) 123-4567</span>
          </div>
          <div className="contact-method">
            <FaEnvelope className="method-icon" />
            <span>support@mogitagroup.com</span>
          </div>
          <div className="contact-method">
            <FaQuestionCircle className="method-icon" />
            <span>Live Chat (24/7)</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SiteMap;