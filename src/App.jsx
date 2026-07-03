import React, { useState } from 'react';
import './App.css';

// Importing our clean sub-component systems
import Login from './components/Login';
import Menu from './components/Menu';
import Cart from './components/Cart';
import Payment from './components/Payment';
import Tracking from './components/Tracking';

function App() {
  // Initialize states dynamically from browser localStorage to persist sessions over page refreshes
  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    return localStorage.getItem("isLoggedIn") === "true";
  });
  
  const [username, setUsername] = useState(() => {
    return localStorage.getItem("username") || "";
  });
  
  const [cart, setCart] = useState([]);
  const [activeView, setActiveView] = useState("menu"); // Views: menu, cart, payment, delivery

  const handleLogin = (user) => {
    setUsername(user);
    setIsLoggedIn(true);
    // Write key parameters directly to browser cache memory
    localStorage.setItem("isLoggedIn", "true");
    localStorage.setItem("username", user);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUsername("");
    setCart([]);
    setActiveView("menu");
    // Purge specific session keys completely on intentional logout
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("username");
  };

  const addToCart = (food) => {
    setCart([...cart, food]);
    alert(`${food.name} added to cart!`);
  };

  const resetOrderFlow = () => {
    setCart([]);
    setActiveView("menu");
  };

  // If user is not logged in, return the Login screen component exclusively
  if (!isLoggedIn) {
    return <Login onLogin={handleLogin} />;
  }

  // Shell Dashboard wrapper after logging in
  return (
    <div className="food-app-shell">
      <header className="app-main-header">
        <div className="app-brand-logo" onClick={() => setActiveView("menu")}>FoodApplication</div>
        <div className="app-navigation-links">
          <button className={`nav-tab-button ${activeView === 'menu' ? 'active-tab' : ''}`} onClick={() => setActiveView("menu")}>Browse Menu</button>
          <button className={`nav-tab-button ${activeView === 'cart' ? 'active-tab' : ''}`} onClick={() => setActiveView("cart")}>🛒 Cart ({cart.length})</button>
          <button className="user-logout-button" onClick={handleLogout}>Logout</button>
        </div>
      </header>

      <main className="app-dynamic-view-port">
        {activeView === "menu" && <Menu username={username} addToCart={addToCart} />}
        {activeView === "cart" && <Cart cart={cart} onProceed={() => setActiveView("payment")} />}
        {activeView === "payment" && <Payment cart={cart} onPaymentComplete={() => setActiveView("delivery")} />}
        {activeView === "delivery" && <Tracking onReset={resetOrderFlow} />}
      </main>
    </div>
  );
}

export default App;
