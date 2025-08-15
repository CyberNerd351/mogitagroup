import React, { useState } from 'react';
import axios from "axios";
import { useLocation, useNavigate } from 'react-router-dom';
import { FaStar, FaShoppingCart, FaBolt, FaTruck, FaMapMarkerAlt, FaCalendarAlt } from 'react-icons/fa';
import './Payment.css';

const MakePayments = () => {
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState("");
  const [error, setError] = useState("");
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [deliveryOption, setDeliveryOption] = useState("standard");
  const [address, setAddress] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("mpesa");
  const navigate = useNavigate();

  const { product } = useLocation().state || {};
  const img_url = 'https://mercymucee.pythonanywhere.com/static/images/';

  const handleQuantityChange = (change) => {
    const newQuantity = quantity + change;
    if (newQuantity >= 1 && newQuantity <= 10) {
      setQuantity(newQuantity);
    }
  };

  const submitPayment = async (e) => {
    e.preventDefault();
    setLoading("Processing your payment...");
    setError("");
    setMessage("");

    try {
      const data = new FormData();
      data.append("phone", phone);
      data.append("amount", product.product_cost * quantity);
      data.append("rating", rating);
      data.append("quantity", quantity);
      data.append("delivery_option", deliveryOption);
      data.append("address", address);

      const response = await axios.post("https://mercymucee.pythonanywhere.com/api/mpesa_payment", data);

      setLoading("");
      setMessage(response.data.message || "Payment initiated successfully!");
    } catch (error) {
      setLoading("");
      setError(error.response?.data?.error || error.message || "Payment failed. Please try again.");
    }
  };

  // const addToCart = () => {
  //   // In a real app, you would add to cart logic here
  //   setMessage("Item added to cart successfully!");
  //   setTimeout(() => navigate("/cart"), 1500);
  // };

  const totalPrice = (product.product_cost * quantity).toFixed(2);
  const deliveryCost = deliveryOption === "express" ? 15.00 : 5.00;
  const grandTotal = (parseFloat(totalPrice) + deliveryCost).toFixed(2);

  return (
    <div className="payment-container">
      <div className="payment-card">
        <div className="payment-header">
          <h2 className="payment-title">Complete Your Purchase</h2>
          <p className="payment-subtitle">Secure checkout process</p>
        </div>

        <div className="checkout-grid">
          {/* Product Information Column */}
          <div className="product-column">
            <div className="product-display">
              <img
                src={img_url + (product.product_photo || 'default.jpg')}
                alt={product.product_name}
                className="product-image"
                onError={(e) => e.target.src = '/fallback-image.png'}
              />
              
              <div className="product-info">
                <h3 className="product-name">{product.product_name}</h3>
                <p className="product-description">{product.product_description}</p>
                <div className="price-section">
                  <span className="original-price">Ksh {product.product_cost}</span>
                  {product.discount && (
                    <span className="discounted-price">Ksh {(product.product_cost * 0.9).toFixed(2)}</span>
                  )}
                </div>
                
                {/* Quantity Selector */}
                <div className="quantity-selector">
                  <label>Quantity:</label>
                  <div className="quantity-controls">
                    <button 
                      onClick={() => handleQuantityChange(-1)} 
                      className="quantity-btn"
                      disabled={quantity <= 1}
                    >
                      -
                    </button>
                    <span className="quantity-value">{quantity}</span>
                    <button 
                      onClick={() => handleQuantityChange(1)} 
                      className="quantity-btn"
                      disabled={quantity >= 10}
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Rating Section */}
            <div className="rating-section">
              <label className="rating-label">Rate this product:</label>
              <div className="stars">
                {[1, 2, 3, 4, 5].map((star) => (
                  <FaStar
                    key={star}
                    className="star"
                    size={24}
                    color={(hover || rating) >= star ? "#FFD700" : "#e4e5e9"}
                    onClick={() => setRating(star)}
                    onMouseEnter={() => setHover(star)}
                    onMouseLeave={() => setHover(null)}
                  />
                ))}
              </div>
            </div>

            {/* Delivery Information */}
            <div className="delivery-info-section">
              <h4 className="section-title">
                <FaTruck className="section-icon" /> Delivery Information
              </h4>
              
              <div className="delivery-options">
                <div 
                  className={`delivery-option Ksh {deliveryOption === "standard" ? "active" : ""}`}
                  onClick={() => setDeliveryOption("standard")}
                >
                  <div className="option-header">
                    <input 
                      type="radio" 
                      name="delivery" 
                      checked={deliveryOption === "standard"}
                      readOnly
                    />
                    <span>Standard Delivery</span>
                  </div>
                  <p className="option-details">
                    <FaCalendarAlt /> 3-5 business days
                  </p>
                  <p className="option-price">Ksh 5.00</p>
                </div>
                
                <div 
                  className={`delivery-option Ksh {deliveryOption === "express" ? "active" : ""}`}
                  onClick={() => setDeliveryOption("express")}
                >
                  <div className="option-header">
                    <input 
                      type="radio" 
                      name="delivery" 
                      checked={deliveryOption === "express"}
                      readOnly
                    />
                    <span>Express Delivery</span>
                  </div>
                  <p className="option-details">
                    <FaCalendarAlt /> 1-2 business days
                  </p>
                  <p className="option-price">Ksh 15.00</p>
                </div>
              </div>
              
              <div className="address-input">
                <label>
                  <FaMapMarkerAlt className="input-icon" /> Delivery Address
                </label>
                <textarea
                  placeholder="Enter your full delivery address"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  required
                />
              </div>
            </div>
          </div>

          {/* Payment Column */}
          <div className="payment-column">
            <div className="order-summary">
              <h4 className="section-title">Order Summary</h4>
              
              <div className="summary-row">
                <span>Subtotal ({quantity} items):</span>
                <span>Ksh {totalPrice}</span>
              </div>
              
              <div className="summary-row">
                <span>Delivery:</span>
                <span>Ksh {deliveryCost.toFixed(2)}</span>
              </div>
              
              <div className="summary-row total">
                <span>Total:</span>
                <span>Ksh {grandTotal}</span>
              </div>
            </div>

            {/* Payment Method */}
            <div className="payment-method">
              <h4 className="section-title">Payment Method</h4>
              
              <div className="method-option">
                <input
                  type="radio"
                  id="mpesa"
                  name="paymentMethod"
                  checked={paymentMethod === "mpesa"}
                  onChange={() => setPaymentMethod("mpesa")}
                />
                <label htmlFor="mpesa">M-Pesa</label>
              </div>
              
              <div className="method-option">
                <input
                  type="radio"
                  id="card"
                  name="paymentMethod"
                  checked={paymentMethod === "card"}
                  onChange={() => setPaymentMethod("card")}
                />
                <label htmlFor="card">Credit/Debit Card</label>
              </div>
              
              {paymentMethod === "mpesa" && (
                <form className="payment-form" onSubmit={submitPayment}>
                  {loading && <div className="alert-loading">{loading}</div>}
                  {error && <div className="alert-error">{error}</div>}
                  {message && <div className="alert-success">{message}</div>}

                  <div className="form-group">
                    <label className="form-label">M-Pesa Phone Number</label>
                    <input
                      type="tel"
                      placeholder="254XXXXXXXXX"
                      className="form-input"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      required
                    />
                  </div>

                  <div className="action-buttons">
                    {/* <button 
                      type="button" 
                      className="add-to-cart-btn"
                      onClick={addToCart}
                    >
                      <FaShoppingCart /> Add to Cart
                    </button> */}
                    
                    <button 
                      type="submit" 
                      className="buy-now-btn"
                    >
                      <FaBolt /> Buy Now
                    </button>
                  </div>
                </form>
              )}
              
              {paymentMethod === "card" && (
                <div className="card-payment-form">
                  <p>Card payment currently unavailable</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MakePayments;