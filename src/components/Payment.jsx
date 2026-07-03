import React from 'react';

function Payment({ cart, onPaymentComplete }) {
  const calculateTotal = () => {
    return cart.reduce((total, item) => total + item.price, 0);
  };

  return (
    <div className="payment-view-container">
      <h3>Secure Payment Gateway</h3>
      <div className="payment-processing-box">
        <p>Total Charge: <strong style={{color: '#2ed573'}}>₹{calculateTotal()}</strong></p>
        <div className="payment-gateway-options">
          <button className="gateway-method-row" onClick={onPaymentComplete}>Pay via UPI App / QR Code Scan</button>
          <button className="gateway-method-row" onClick={onPaymentComplete}>Credit or Debit Card</button>
          <button className="gateway-method-row" onClick={onPaymentComplete}>Cash on Delivery (COD)</button>
        </div>
      </div>
    </div>
  );
}

export default Payment;
