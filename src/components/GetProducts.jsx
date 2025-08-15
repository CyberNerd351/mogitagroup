import axios from "axios";
import { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { FaSearch } from "react-icons/fa";
import './Products.css';
import Navbar from './Navbar'; // Import our custom Navbar
import Footer from './Footer'
import MogitaChatAssistant from "./MogitaChatAssistant";
import MogitaCarousel from "./MogitaCarousel";


const GetProducts = () => {
  const [loading, setLoading] = useState('');
  const [error, setError] = useState('');
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");
  const resetTimer = useRef(null);

  const img_url = 'https://mercymucee.pythonanywhere.com/static/images/';
  const navigate = useNavigate();

  // Define product categories
  const categories = [
    { id: "all", name: "All Products" },
    { id: "chainlink", name: "Chainlink" },
    { id: "chicken_mesh", name: "Chicken Mesh" },
    { id: "aluminium", name: "Aluminium Products" },
    { id: "rentals", name: "Equipment Rentals" }
  ];

  const get_products = async () => {
    setLoading('Please wait as we load the products...');
    try {
      const response = await axios.get('https://mercymucee.pythonanywhere.com/api/get_products_details');
      // Add category to each product based on description
      const categorizedProducts = response.data.map(product => {
        let category = "other";
        const desc = product.product_description.toLowerCase();
        
        if (desc.includes("chainlink") || desc.includes("chain link")) {
          category = "chainlink";
        } else if (desc.includes("chicken mesh") || desc.includes("poultry netting")) {
          category = "chicken_mesh";
        } else if (desc.includes("aluminium") || desc.includes("aluminum")) {
          category = "aluminium";
        } else if (desc.includes("rental") || desc.includes("hire") || desc.includes("equipment")) {
          category = "rentals";
        }
        
        return { ...product, category };
      });
      
      setProducts(categorizedProducts);
      setFilteredProducts(categorizedProducts);
      setLoading('');
    } catch (error) {
      setLoading('');
      setError(error.message);
    }
  };

  useEffect(() => {
    get_products();

    return () => {
      if (resetTimer.current) clearTimeout(resetTimer.current);
    };
  }, []);

  const handleSearch = () => {
    const query = searchQuery.trim().toLowerCase();
    let filtered = [...products];

    // Apply category filter first
    if (activeCategory !== "all") {
      filtered = filtered.filter(product => product.category === activeCategory);
    }

    // Then apply search query
    if (query) {
      filtered = filtered.filter((product) =>
        product.product_name.toLowerCase().includes(query) ||
        product.product_description.toLowerCase().includes(query)
      );
    }

    setFilteredProducts(filtered);

    if (resetTimer.current) clearTimeout(resetTimer.current);
    resetTimer.current = setTimeout(() => {
      filterByCategory(activeCategory);
      setSearchQuery("");
    }, 10000);
  };

  const filterByCategory = (categoryId) => {
    setActiveCategory(categoryId);
    if (categoryId === "all") {
      setFilteredProducts(products);
    } else {
      setFilteredProducts(products.filter(product => product.category === categoryId));
    }
    setSearchQuery("");
  };

  const handlePurchase = (product) => {
    clearTimeout(resetTimer.current);
    navigate('/MakePayments', { state: { product } });
  };

  return (
    <div className="products-container">
      <Navbar /> {/* Add the Navbar component here */}
      <div className="search-section">
        <div className="search-container">
          <div className="search-bar-container">
            <input
              type="text"
              placeholder="Search products by name or description..."
              className="search-bar"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") handleSearch();
              }}
            />
            <button className="search-btn" onClick={handleSearch}>
              <FaSearch /> Search
            </button>
          </div>

          <div className="categories">
            {categories.map((category) => (
              <button
                key={category.id}
                className={`category-btn ${activeCategory === category.id ? 'active' : ''}`}
                onClick={() => filterByCategory(category.id)}
              >
                {category.name}
              </button>
            ))}
          </div>
          <br />
          <MogitaChatAssistant/>
          <MogitaCarousel/>
        </div>
      </div>

      {loading && <div className="loading-message">{loading}</div>}
      {error && <div className="error-message">{error}</div>}

      <div className="products-grid">
        {filteredProducts?.length > 0 ? (
          filteredProducts.map((product) => (
            <div className="product-card" key={product.id}>
              <div className="product-img-container">
                <img
                  src={img_url + (product.product_photo || 'default.jpg')}
                  alt={product.product_name}
                  className="product-img"
                  onError={(e) => e.target.src = '/fallback-image.png'}
                />
              </div>
              <div className="product-body">
                <h3 className="product-title">{product.product_name}</h3>
                <span className="product-category">
                  {categories.find(c => c.id === product.category)?.name || 'Other'}
                </span>
                <p className="product-description">
                  {product.product_description?.length > 100
                    ? `${product.product_description.slice(0, 100)}...`
                    : product.product_description || "No description available"}
                </p>
                <div className="product-price">{product.product_cost}</div>
                <button
                  className="purchase-btn"
                  onClick={() => handlePurchase(product)}
                >
                  Purchase Now
                </button>
              </div>
            </div>
          ))
        ) : (
          <div className="no-products">
            {searchQuery 
              ? "No products found matching your search." 
              : activeCategory === "all"
                ? "No products available."
                : `No  ${categories.find(c => c.id === activeCategory)?.name.toLowerCase()} available.`}
          </div>
        )}
      </div>
      {/* <MogitaChatAssistant/> */}
      <Footer/>
    </div>
  );
};

export default GetProducts;