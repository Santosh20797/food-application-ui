import React from 'react';
import Menu from '../components/Menu'; // Import your component

function HomeMenu({ username, addToCart }) {
  return (
    <div className="page-wrapper">
      {/* HomeMenu page hosts the Menu component */}
      <Menu username={username} addToCart={addToCart} />
    </div>
  );
}

export default HomeMenu;
