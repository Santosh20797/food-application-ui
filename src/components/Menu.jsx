import React, { useState, useEffect } from 'react';
import axios from 'axios';

// Self-contained visual fallback graphics matching your live inventory category strings
const CATEGORY_ICONS = {
  "Starters & Sides": "data:image/svg+xml;utf8,<svg xmlns='http://w3.org' viewBox='0 0 100 100'><rect width='100' height='100' fill='%23ffeaa7'/><text y='65' x='25' font-size='45'>🍲</text></svg>",
  "Pizzas & Pasta": "data:image/svg+xml;utf8,<svg xmlns='http://w3.org' viewBox='0 0 100 100'><rect width='100' height='100' fill='%23ffcbaf'/><text y='65' x='25' font-size='45'>🍕</text></svg>",
  "Burgers & Wraps": "data:image/svg+xml;utf8,<svg xmlns='http://w3.org' viewBox='0 0 100 100'><rect width='100' height='100' fill='%23ffe2b3'/><text y='65' x='25' font-size='45'>🍔</text></svg>",
  "Desserts & Beverages": "data:image/svg+xml;utf8,<svg xmlns='http://w3.org' viewBox='0 0 100 100'><rect width='100' height='100' fill='%23ffd3b6'/><text y='65' x='25' font-size='45'>🍛</text></svg>",
  "Non-Veg": "data:image/svg+xml;utf8,<svg xmlns='http://w3.org' viewBox='0 0 100 100'><rect width='100' height='100' fill='%23ff9f43'/><text y='65' x='25' font-size='45'>🍗</text></svg>"
};

function Menu({ username, addToCart }) {
  const [inventoryItems, setInventoryItems] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Filtering States
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  // Fetch from your verified live endpoint
  useEffect(() => {
    axios.get('http://localhost:8084/api/inventory')
      .then((response) => {
        setInventoryItems(response.data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error connecting to Item-Service:", error);
        setLoading(false);
      });
  }, []);

  // Dynamically assign names and prices based on MenuItemId since they aren't in this table yet
  const getDynamicItemDetails = (menuItemId) => {
    switch(menuItemId) {
      case 1: return { name: "Special Non-Veg Combo", price: 340 };
      case 2: return { name: "Crispy Garlic Bread", price: 120 };
      case 3: return { name: "Chocolate Lava Cake", price: 180 };
      case 4: return { name: "Classic Chicken Burger", price: 199 };
      case 5: return { name: "Creamy Alfredo Pasta", price: 280 };
      default: return { name: `Delicious Dish #${menuItemId}`, price: 150 + (menuItemId * 5) };
    }
  };

  // Extract a clean unique categories list from your live database array
  const categoriesList = ["All", ...new Set(inventoryItems.map(item => item.category).filter(Boolean))];

  // Dynamic filter processing block
  const filteredInventory = inventoryItems.filter((item) => {
    const details = getDynamicItemDetails(item.menuItemId);
    const matchesSearch = details.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "All" || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  if (loading) {
    return <div style={{ padding: '60px', textAlign: 'center', fontWeight: '600' }}>Loading items from database...</div>;
  }

  return (
    <div>
      {/* Headings Info */}
      <div className="app-hero-welcome">
        <h2>Welcome back, {username}!</h2>
        <p>Live inventory trackers verified via port 8084 endpoints</p>
      </div>

      {/* Interactive Search & Category Filter Section */}
      <div className="filter-controls-container">
        <input 
          type="text" 
          placeholder="Search for a food item..." 
          className="menu-search-input"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        
        <div className="category-pill-row">
          {categoriesList.map((cat) => (
            <button 
              key={cat} 
              className={`category-pill-btn ${selectedCategory === cat ? 'active-pill' : ''}`}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <h3>Inspiration for your first order</h3>

      {/* Grid Rendering Block */}
      <div className="food-grid-layout">
        {filteredInventory.length === 0 ? (
          <p className="no-results-msg">No food items found matching your filters.</p>
        ) : (
          filteredInventory.map((item) => {
            const details = getDynamicItemDetails(item.menuItemId);
            const isOutOfStock = item.stockQuantity <= 0;

            return (
              <div key={item.id} className="food-card-wrapper" style={{ opacity: isOutOfStock ? 0.6 : 1 }}>
                {/* Dynamically loads corresponding icon based on your backend string properties */}
                <img src={CATEGORY_ICONS[item.category] || CATEGORY_ICONS["Starters & Sides"]} alt={item.category} className="food-card-image" />
                
                <div className="food-card-body">
                  <div className="food-card-row">
                    <h4>{details.name}</h4>
                    <span className="food-rating-badge">4.4★</span>
                  </div>
                  
                  <p className="food-category-text">{item.category} (ID: #{item.menuItemId})</p>
                  
                  <div className="food-card-row" style={{ marginBottom: '10px' }}>
                    <span style={{ fontSize: '12px', fontWeight: 'bold', color: isOutOfStock ? '#e74c3c' : '#2ed573' }}>
                      {isOutOfStock ? "🚫 Out of Stock" : `🔥 Stock: ${item.stockQuantity} Left`}
                    </span>
                    <p className="food-price-text">₹{details.price}</p>
                  </div>
                  
                  <button 
                    className="food-add-cart-btn" 
                    onClick={() => addToCart({ id: item.menuItemId, name: details.name, price: details.price, category: item.category })}
                    disabled={isOutOfStock}
                    style={{ backgroundColor: isOutOfStock ? '#bdc3c7' : '', cursor: isOutOfStock ? 'not-allowed' : 'pointer' }}
                  >
                    {isOutOfStock ? "Sold Out" : "Add to Cart +"}
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}

export default Menu;
