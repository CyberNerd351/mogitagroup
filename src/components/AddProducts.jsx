import React, { useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { FaProductHunt, FaFileAlt, FaDollarSign, FaImage } from 'react-icons/fa';
import './AddProducts.css';

const AddProducts = () => {
  const [product_name, setProductName] = useState('');
  const [product_description, setProductDescription] = useState('');
  const [product_cost, setProductCost] = useState('');
  const [product_photo, setProductPhoto] = useState(null);
  const [loading, setLoading] = useState('');
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    setLoading('Uploading product...');
    setError('');
    setSuccess('');

    try {
      const data = new FormData();
      data.append('product_name', product_name);
      data.append('product_description', product_description);
      data.append('product_cost', product_cost);
      if (product_photo) {
        data.append('product_photo', product_photo);
      }

      const response = await axios.post(
        'https://mercymucee.pythonanywhere.com/api/add_product',
        data,
        {
          headers: {
            'Content-Type': 'multipart/form-data'
          }
        }
      );

      setLoading('');
      setSuccess(response.data.Message || 'Product added successfully!');
      
      // Clear form on success
      if (response.data.success) {
        setProductName('');
        setProductDescription('');
        setProductCost('');
        setProductPhoto(null);
      }
    } catch (error) {
      setLoading('');
      setError(error.response?.data?.error || error.message || 'Failed to add product');
    }
  };

  return (
    <div className="add-products-container">
      <div className="add-products-card">
        <div className="add-products-header">
          <h2 className="add-products-title">Add New Product</h2>
          <div className="nav-button">
            <Link to='/'>View All Products</Link>
          </div>
        </div>

        <form onSubmit={submit}>
          {loading && <div className="alert-loading">{loading}</div>}
          {error && <div className="alert-error">{error}</div>}
          {success && <div className="alert-success">{success}</div>}

          <div className="form-group">
            <label className="form-label">Product Name</label>
            <div className="input-group">
              <span className="input-icon"><FaProductHunt /></span>
              <input
                type="text"
                placeholder="Enter product name"
                className="form-input"
                required
                value={product_name}
                onChange={(e) => setProductName(e.target.value)}
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Product Description</label>
            <div className="input-group">
              <span className="input-icon"><FaFileAlt /></span>
              <textarea
                placeholder="Enter product description"
                className="form-textarea"
                required
                value={product_description}
                onChange={(e) => setProductDescription(e.target.value)}
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Product Cost ($)</label>
            <div className="input-group">
              <span className="input-icon"><FaDollarSign /></span>
              <input
                type="number"
                className="form-input"
                placeholder="Enter product cost"
                required
                min="0"
                step="0.01"
                value={product_cost}
                onChange={(e) => setProductCost(e.target.value)}
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Product Image</label>
            <div className="input-group">
              <span className="input-icon"><FaImage /></span>
              <input
                type="file"
                className="form-file-input"
                required
                accept="image/*"
                onChange={(e) => setProductPhoto(e.target.files[0])}
              />
            </div>
          </div>

          <button type="submit" className="submit-button">
            Add Product
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddProducts;