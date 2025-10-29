import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Products from './components/Products';
import Cart from './components/Cart';
import Checkout from './components/Checkout';
import { getCart } from './api';
import './App.css';

function App() {
  const [cartCount, setCartCount] = useState(0);

  const fetchCartCount = async () => {
    try {
      const response = await getCart();
      if (response.data.success) {
        setCartCount(response.data.cart.itemCount);
      }
    } catch (error) {
      console.error('Error fetching cart count:', error);
    }
  };

  useEffect(() => {
    fetchCartCount();
  }, []);

  return (
    <Router>
      <div className="App">
        <header className="app-header">
          <div className="container">
            <div className="header-content">
              <Link to="/" className="logo">
                <span className="logo-icon">🛍️</span>
                <span className="logo-text">Vibe Commerce</span>
              </Link>
              <nav className="nav-links">
                <Link to="/" className="nav-link">Products</Link>
                <Link to="/cart" className="nav-link cart-link">
                  <span className="cart-icon">🛒</span>
                  Cart
                  {cartCount > 0 && (
                    <span className="cart-badge">{cartCount}</span>
                  )}
                </Link>
              </nav>
            </div>
          </div>
        </header>

        <main className="main-content">
          <Routes>
            <Route 
              path="/" 
              element={<Products onCartUpdate={fetchCartCount} />} 
            />
            <Route 
              path="/cart" 
              element={<Cart onCartUpdate={fetchCartCount} />} 
            />
            <Route 
              path="/checkout" 
              element={<Checkout onCartUpdate={fetchCartCount} />} 
            />
          </Routes>
        </main>

        <footer className="app-footer">
          <div className="container">
            <p>&copy; 2025 Vibe Commerce. All rights reserved.</p>
            <p>Built with React & Node.js for internship screening</p>
          </div>
        </footer>

        <ToastContainer
          position="top-right"
          autoClose={3000}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
          theme="light"
        />
      </div>
    </Router>
  );
}

export default App;
