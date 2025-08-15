import React, { useState } from 'react';
import { FaChevronDown, FaChevronUp } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import './FAQ.css';

const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState(null);
  const navigate = useNavigate();

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  const handleContactClick = () => {
    navigate('/ContactSupport');
  };

  const faqs = [
    {
      question: "What products does Mogita Group specialize in?",
      answer: "Mogita Group is a leading provider of high-quality construction and industrial products including chainlink fencing, chicken mesh, aluminium products, and equipment rentals. We serve contractors, businesses, and homeowners with durable solutions."
    },
    {
      question: "How can I place an order with Mogita Group?",
      answer: "You can place orders through our website, by visiting our physical stores, or by contacting our sales team directly. We offer flexible ordering options to suit your needs."
    },
    {
      question: "What are your delivery options and timelines?",
      answer: "We offer nationwide delivery with standard lead times of 3-5 business days for most products. Express delivery options are available for urgent requirements. Delivery timelines may vary based on product availability and location."
    },
    {
      question: "Do you offer bulk purchase discounts?",
      answer: "Yes, we provide competitive pricing and special discounts for bulk purchases and long-term contracts. Contact our sales team for customized quotes based on your project requirements."
    },
    {
      question: "What payment methods do you accept?",
      answer: "We accept various payment methods including M-Pesa, bank transfers, credit/debit cards, and cash on delivery for certain orders. Corporate accounts have additional payment options available."
    },
    {
      question: "What is your return policy?",
      answer: "We accept returns of unused products in original packaging within 14 days of purchase. Special order items may have different return conditions. Please contact our customer service for specific return authorization."
    },
    {
      question: "Do you provide installation services?",
      answer: "While we primarily supply materials, we can recommend trusted installation partners for our products. Some of our equipment rentals include optional installation services."
    },
    {
      question: "How can I contact customer support?",
      answer: "Our customer support team is available via phone at +254 700 000000, email at support@mogitagroup.com, or through the contact form on our website. We're available Monday to Friday, 8:00 AM to 5:00 PM EAT."
    }
  ];

  return (
    <div className="faq-container">
      <div className="faq-header">
        <h1>Frequently Asked Questions</h1>
        <p className="faq-subtitle">Find answers to common questions about our products and services</p>
      </div>

      <div className="faq-accordion">
        {faqs.map((faq, index) => (
          <div 
            key={index} 
            className={`faq-item ${activeIndex === index ? 'active' : ''}`}
            onClick={() => toggleFAQ(index)}
          >
            <div className="faq-question">
              <h3>{faq.question}</h3>
              <span className="faq-icon">
                {activeIndex === index ? <FaChevronUp /> : <FaChevronDown />}
              </span>
            </div>
            {activeIndex === index && (
              <div className="faq-answer">
                <p>{faq.answer}</p>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="faq-contact">
        <p>Didn't find what you're looking for?</p>
        <button className="contact-btn" onClick={handleContactClick}>Contact Our Support Team</button>
      </div>
    </div>
  );
};

export default FAQ;