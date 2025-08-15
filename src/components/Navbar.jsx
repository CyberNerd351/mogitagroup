import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import './Navbar.css'
import {
  FaHome,
  FaInfoCircle,
  FaQuestionCircle,
  FaUserCircle
} from "react-icons/fa";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [showHelpDropdown, setShowHelpDropdown] = useState(false);

  const navigate = useNavigate();

  const toggleMenu = () => setIsOpen(!isOpen);

  const handlePersonIconClick = () => {
    navigate("/signup");
  };

  const handleFAQClick = () => {
    navigate("/faqs");
    setIsOpen(false);
    setShowHelpDropdown(false);
  };

  const handleSupportClick = () => {
    navigate("/ContactSupport");
    setIsOpen(false);
    setShowHelpDropdown(false);
  };

  return (
    <nav className="navbar">
      {/* Logo */}
      <div className="navbar-brand">
        <span className="logo-main">MOGITA</span>
        <span className="logo-accent">Group</span>
      </div>

      {/* Navigation Links */}
      <div className={`nav-links ${isOpen ? "open" : ""}`}>
        <Link to="/" onClick={() => setIsOpen(false)} className="nav-link">
          <FaHome className="nav-icon" /> HOME
        </Link>
        <Link to="/aboutus" onClick={() => setIsOpen(false)} className="nav-link">
          <FaInfoCircle className="nav-icon" /> About Us
        </Link>

        {/* Help Dropdown */}
        <div className="dropdown-container">
          <div 
            className="nav-link dropdown-toggle"
            onClick={() => setShowHelpDropdown(!showHelpDropdown)}
          >
            <FaQuestionCircle className="nav-icon" /> Help
          </div>
          {showHelpDropdown && (
            <div className="dropdown-menu">
              <div onClick={handleFAQClick} className="dropdown-item">📘 FAQs</div>
              <div onClick={handleSupportClick} className="dropdown-item">📞 Contact Support</div>
            </div>
          )}
        </div>
      </div>

      {/* Right Controls */}
      <div className="nav-controls">
        <button className="user-btn" onClick={handlePersonIconClick} title="Sign Up / Sign In">
          <FaUserCircle className="control-icon" />
        </button>
      </div>
    
    </nav>
  );
};

export default Navbar;