import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import AboutUs from './components/AboutUs.jsx';
import ProductList from './components/ProductList.jsx';
import CartItem from './components/CartItem.jsx';

function App() {
  const [page, setPage] = useState('landing');
  const cartItems = useSelector((state) => state.cart.items);
  const totalQuantity = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  if (page === 'landing') {
    return (
      <div className="landing-page">
        <div className="landing-overlay">
          <h1>Paradise Nursery</h1>
          <p>Your trusted online plant shop for beautiful indoor and outdoor plants.</p>
          <button className="get-started-btn" onClick={() => setPage('products')}>
            Get Started
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="app">
      <header className="navbar">
        <h2 className="logo" onClick={() => setPage('landing')}>Paradise Nursery</h2>
        <nav>
          <button onClick={() => setPage('products')}>Products</button>
          <button onClick={() => setPage('about')}>About Us</button>
          <button onClick={() => setPage('cart')}>Cart ({totalQuantity})</button>
        </nav>
      </header>

      <main>
        {page === 'products' && <ProductList />}
        {page === 'about' && <AboutUs />}
        {page === 'cart' && <CartItem setPage={setPage} />}
      </main>
    </div>
  );
}

export default App;
