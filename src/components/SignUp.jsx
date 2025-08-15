import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { MdPerson, MdEmail, MdPhone, MdLock, MdVisibility, MdVisibilityOff } from 'react-icons/md';
import './SignUp.css';

const SignUp = () => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState("");
  const [error, setError] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    setLoading("Please wait as we upload your data");
    setError("");
    setSuccess("");

    try {
      const data = new FormData();
      data.append("username", username);
      data.append("email", email);
      data.append("phone", phone);
      data.append("password", password);

      const response = await axios.post("https://mogitagroup.pythonanywhere.com/api/signup", data);
      setLoading("");
      setSuccess(response.data.Success || "Registration successful!");
    } catch (error) {
      setLoading("");
      setError(error.response?.data?.error || error.message || "Registration failed. Please try again.");
    }
  };

  return (
    <div className="signup-container">
      <div className="signup-card">
        <div className="signup-header">
          <h2 className="signup-title">Create Account</h2>
          <p className="signup-subtitle">Join our community today</p>
        </div>

        <form onSubmit={submit}>
          {loading && <div className="alert-loading">{loading}</div>}
          {error && <div className="alert-error">{error}</div>}
          {success && <div className="alert-success">{success}</div>}

          <div className="form-group">
            <label className="form-label">Username</label>
            <div className="input-group">
              <span className="input-icon"><MdPerson /></span>
              <input
                type="text"
                placeholder="Enter username"
                className="form-input"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Email</label>
            <div className="input-group">
              <span className="input-icon"><MdEmail /></span>
              <input
                type="email"
                placeholder="Enter email"
                className="form-input"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Phone Number</label>
            <div className="input-group">
              <span className="input-icon"><MdPhone /></span>
              <input
                type="tel"
                placeholder="Enter phone number"
                className="form-input"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Password</label>
            <div className="input-group">
              <span className="input-icon"><MdLock /></span>
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter password"
                className="form-input"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <span
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <MdVisibilityOff /> : <MdVisibility />}
              </span>
            </div>
          </div>

          <button type="submit" className="submit-button">
            Sign Up
          </button>

          <div className="login-link">
            Already have an account?{' '}
            <Link to="/signin">Sign In</Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SignUp;