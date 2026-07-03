import React, { useState } from 'react';
import axios from 'axios';

function Cart({ cart, updateQuantity, removeItem, onProceed }) {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const calculateTotal = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const handleOrderSubmission = async () => {
    if (cart.length === 0) return;
    setIsSubmitting(true);

    try {
      // Loop through each item in the cart and submit a request matching your exact database schema
      // Since your Order entity tracks singular menuItemId properties per record:
      for (const item of cart) {
        const orderPayload = {
          menuItemId: item.id,                 // Matches your exact key: menuItemId
          quantity: item.quantity,             // Matches your exact key: quantity
          totalAmount: item.price * item.quantity, // Matches your exact key: totalAmount
          orderStatus: "PLACED"                // Default starting status string
        };

        // Fire HTTP POST request to your Order-Service running on port 8081
        await axios.post('http://localhost:8081/api/orders', orderPayload);
      }

      // Move user to the Payment page step upon successful pipeline responses
      onProceed();
    } catch (error) {
      console.error("Order processing pipeline interrupted:", error);
      alert("Failed to synchronize with Order-Service. Verify your 8081 backend parameters.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="basket-view-container">
      <h3>Your Selected Food Items</h3>
      {cart.length === 0 ? (
        <div className="empty-cart-state">
          <p className="empty-notice">Your shopping cart is currently empty.</p>
        </div>
      ) : (
        <div className="basket-checkout-layout">
          {/* Basket Left Column Items Listings */}
          <div className="basket-items-list">
            {cart.map((item) => (
              <div key={item.id} className="basket-single-row">
                <div className="item-meta-info">
                  <span className="cart-item-title">{item.name}</span>
                  <span className="cart-item-subtitle">{item.category || "General"}</span>
                </div>
                
                <div className="quantity-controls-block">
                  <button className="qty-modifier-btn" onClick={() => updateQuantity(item.id, -1)}>-</button>
                  <span className="qty-numeric-display">{item.quantity}</span>
                  <button className="qty-modifier-btn" onClick={() => updateQuantity(item.id, 1)}>+</button>
                </div>

                <div className="price-and-delete-actions">
                  <strong className="item-aggregated-price">₹{item.price * item.quantity}</strong>
                  <button className="item-delete-trash-btn" onClick={() => removeItem(item.id)}>🗑️</button>
                </div>
              </div>
            ))}
          </div>
          
          {/* Summary Billings Right Panel Card */}
          <div className="basket-summary-card">
            <h4>Total Bill Amount: ₹{calculateTotal()}</h4>
            <p className="summary-tax-note">Includes real-time microservice calculation matrices</p>
            <button 
              className="confirm-checkout-btn" 
              onClick={handleOrderSubmission}
              disabled={isSubmitting}
            >
              {isSubmitting ? "Generating Transaction Log..." : "Proceed to Payment"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Cart;
