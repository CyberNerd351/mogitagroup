import React, { useState, useEffect, useRef } from 'react';
import {
  FaRegPaperPlane,
  FaRobot,
  FaTimes,
  FaExpand,
  FaCompress,
  FaInfoCircle,
  FaShoppingBag,
  FaUser,
  FaMapMarkerAlt,
  FaCreditCard,
  FaClock,
  FaPhone,
  FaEnvelope,
  FaComment
} from 'react-icons/fa';
import './MogitaChatAssistant.css';

const MogitaChatAssistant = () => {
  const [messages, setMessages] = useState([
    { text: "✨ Welcome to Mogita Group! I'm your virtual assistant. How may I help you today?", isBot: true }
  ]);
  const [isOpen, setIsOpen] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const messagesEndRef = useRef(null);

  // Auto-scroll to bottom when messages update
  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const handleSend = (input) => {
    const userMessage = { text: input, isBot: false };
    setMessages((prevMessages) => [...prevMessages, userMessage]);

    // Simulate typing indicator
    setMessages((prevMessages) => [...prevMessages, { text: "Typing...", isBot: true, isTyping: true }]);

    // Simulate bot response delay
    setTimeout(() => {
      setMessages((prevMessages) => prevMessages.filter(msg => !msg.isTyping));
      const botResponse = getBotResponse(input);
      const botMessage = { text: botResponse, isBot: true };
      setMessages((prevMessages) => [...prevMessages, botMessage]);
    }, 1000 + Math.random() * 1000);
  };

  const getBotResponse = (input) => {
    const text = input.toLowerCase();

    // Premium responses with rich information
    if (text.includes("hi") || text.includes("hello") || text.includes("hey")) 
      return "👋 Hello! Welcome to Mogita Group's premium assistance. How can I serve you today?";
    
    if (text.includes("how are you")) 
      return "🌟 I'm excellent and fully operational! Ready to provide you with top-tier support for all Mogita Group services.";
    
    if (text.includes("bye") || text.includes("goodbye") || text.includes("exit")) 
      return "✨ Thank you for choosing Mogita Group! Have a wonderful day. Type anytime if you need further assistance.";
    
    if (text.includes("thank")) 
      return "🙏 It's my pleasure to assist you! Is there anything else you'd like to know about Mogita Group?";
    
    if (text.includes("mogita") || text.includes("about") || text.includes("company")) 
      return "🏢 Mogita Group is a diversified conglomerate with interests in technology, logistics, and consumer services across Africa. We're committed to innovation and excellence.";
    
    if (text.includes("service") || text.includes("offer") || text.includes("product")) 
      return "🛍️ Our services include:\n• Mogita Logistics (Premium delivery network)\n• Mogita Pay (Secure payment solutions)\n• Mogita Tech (Enterprise software)\n• Mogita Retail (E-commerce platforms)";
    
    if (text.includes("location") || text.includes("where") || text.includes("operate")) 
      return "🌍 We operate in 12 African countries with headquarters in Nairobi. Our regional offices are in Lagos, Johannesburg, and Cairo.";
    
    if (text.includes("contact") || text.includes("reach") || text.includes("phone")) 
      return "📞 Contact options:\n• Phone: +254 700 123 456\n• Email: support@mogitagroup.com\n• Live chat: Available 24/7 on our website";
    
    if (text.includes("career") || text.includes("job") || text.includes("work")) 
      return "💼 Exciting career opportunities await! Visit our Careers page or send your CV to talent@mogitagroup.com";
    
    if (text.includes("partner") || text.includes("collaborate") || text.includes("business")) 
      return "🤝 We welcome strategic partnerships! Contact our Business Development team at partnerships@mogitagroup.com";
    
    if (text.includes("payment") || text.includes("pay") || text.includes("mpesa")) 
      return "💳 We accept:\n• M-Pesa\n• Credit/Debit Cards\n• Bank Transfers\n• Mogita Pay Wallet\nAll transactions are securely encrypted.";
    
    if (text.includes("delivery") || text.includes("ship") || text.includes("time")) 
      return "⏱️ Delivery times:\n• Nairobi: 2-4 hours\n• Other cities: 24-48 hours\n• International: 3-5 business days\nTracking available for all shipments.";
    
    if (text.includes("tech") || text.includes("software") || text.includes("solution")) 
      return "💻 Mogita Tech offers:\n• Enterprise SaaS solutions\n• Custom software development\n• Cloud services\n• AI and Data Analytics\nRequest a demo on our website!";
    
    if (text.includes("return") || text.includes("refund") || text.includes("policy")) 
      return "🔄 Our return policy:\n• 14-day money back guarantee\n• Free returns for defective items\n• Refund processed within 3 business days";
    
    if (text.includes("premium") || text.includes("elite") || text.includes("vip")) 
      return "⭐ Mogita Elite Membership benefits:\n• Priority customer support\n• Exclusive discounts\n• Early access to new products\n• Personal account manager";
    
    if (text.includes("help") || text.includes("support") || text.includes("issue")) 
      return "🛎️ Our premium support team is available 24/7 through:\n• Live chat\n• Phone: +254 700 123 456\n• Email: support@mogitagroup.com\nAverage response time: <5 minutes";

    // Default response with quick action suggestions
    return (
      `🤖 I'm not sure I understood. Here are popular queries:\n\n` +
      `1. About Mogita Group services\n` +
      `2. Contact information\n` +
      `3. Delivery options\n` +
      `4. Career opportunities\n` +
      `5. Partnership inquiries\n\n` +
      `Or try rephrasing your question.`
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const input = e.target.input.value.trim();
    if (input) {
      handleSend(input);
    }
    e.target.reset();
  };

  const toggleFullscreen = () => {
    setIsFullscreen(!isFullscreen);
  };

  const toggleChat = () => {
    setIsOpen(!isOpen);
  };

  const quickActions = [
    { icon: <FaInfoCircle />, text: "About Us" },
    { icon: <FaShoppingBag />, text: "Our Services" },
    { icon: <FaUser />, text: "My Account" },
    { icon: <FaMapMarkerAlt />, text: "Locations" },
    { icon: <FaCreditCard />, text: "Payments" },
    { icon: <FaClock />, text: "Delivery Times" },
    { icon: <FaPhone />, text: "Contact Us" },
    { icon: <FaEnvelope />, text: "Email Support" }
  ];

  return (
    <>
      {/* Floating Chat Button */}
      <button className="floating-chat-button" onClick={toggleChat}>
        <FaComment className="chat-button-icon" />
      </button>

      {/* Chat Popup */}
      {isOpen && (
        <div className={`mogita-chat-container ${isFullscreen ? 'fullscreen' : ''}`}>
          <div className="mogita-chat-box">
            <div className="chat-header">
              <div className="header-left">
                <FaRobot className="header-icon" />
                <h4>Mogita Premium Assistant</h4>
                <span className="status-badge">Online</span>
              </div>
              <div className="header-actions">
                <button onClick={toggleFullscreen} className="action-btn">
                  {isFullscreen ? <FaCompress /> : <FaExpand />}
                </button>
                <button onClick={toggleChat} className="action-btn">
                  <FaTimes />
                </button>
              </div>
            </div>
            
            <div className="chat-messages">
              {messages.map((msg, index) => (
                <div 
                  key={index} 
                  className={`message ${msg.isBot ? 'bot' : 'user'} ${msg.isTyping ? 'typing' : ''}`}
                >
                  {msg.isBot && !msg.isTyping && (
                    <div className="bot-avatar">
                      <FaRobot />
                    </div>
                  )}
                  <div className="message-content">
                    {msg.isTyping ? (
                      <div className="typing-indicator">
                        <span></span>
                        <span></span>
                        <span></span>
                      </div>
                    ) : (
                      <p>{msg.text}</p>
                    )}
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            <div className="quick-actions">
              {quickActions.map((action, index) => (
                <button 
                  key={index} 
                  className="quick-action-btn"
                  onClick={() => handleSend(action.text)}
                >
                  {action.icon}
                  <span>{action.text}</span>
                </button>
              ))}
            </div>

            <form onSubmit={handleSubmit} className="chat-input-form">
              <div className="chat-input-container">
                <input 
                  type="text" 
                  name="input" 
                  placeholder="Type your message here..." 
                  autoComplete="off"
                  required 
                />
                <button type="submit" className="send-btn">
                  <FaRegPaperPlane />
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default MogitaChatAssistant;