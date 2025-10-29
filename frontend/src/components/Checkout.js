import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { toast } from 'react-toastify';
import { checkout, getCart } from '../api';
import './Checkout.css';

function Checkout({ onCartUpdate }) {
  const [cart, setCart] = useState({ items: [], totalAmount: 0 });
  const [formData, setFormData] = useState({
    customerName: '',
    customerEmail: ''
  });
  const [loading, setLoading] = useState(false);
  const [showReceipt, setShowReceipt] = useState(false);
  const [receipt, setReceipt] = useState(null);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    // Get cart from navigation state or fetch it
    if (location.state?.cart) {
      setCart(location.state.cart);
    } else {
      fetchCart();
    }
  }, [location.state]);

  const fetchCart = async () => {
    try {
      const response = await getCart();
      if (response.data.success) {
        if (response.data.cart.items.length === 0) {
          toast.error('Your cart is empty');
          navigate('/cart');
          return;
        }
        setCart(response.data.cart);
      }
    } catch (err) {
      console.error('Error fetching cart:', err);
      toast.error('Failed to load cart');
      navigate('/cart');
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const validateForm = () => {
    if (!formData.customerName.trim()) {
      toast.error('Please enter your name');
      return false;
    }

    if (!formData.customerEmail.trim()) {
      toast.error('Please enter your email');
      return false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.customerEmail)) {
      toast.error('Please enter a valid email address');
      return false;
    }

    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    if (cart.items.length === 0) {
      toast.error('Your cart is empty');
      navigate('/cart');
      return;
    }

    try {
      setLoading(true);
      const checkoutData = {
        customerName: formData.customerName.trim(),
        customerEmail: formData.customerEmail.trim(),
        cartItems: cart.items,
        userId: 'guest-user'
      };

      const response = await checkout(checkoutData);

      if (response.data.success) {
        setReceipt(response.data.receipt);
        setShowReceipt(true);
        onCartUpdate();
        toast.success('Order placed successfully!');
      } else {
        throw new Error('Checkout failed');
      }
    } catch (err) {
      console.error('Error during checkout:', err);
      toast.error(err.response?.data?.message || 'Checkout failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleCloseReceipt = () => {
    setShowReceipt(false);
    setFormData({ customerName: '', customerEmail: '' });
    navigate('/');
  };

  if (showReceipt && receipt) {
    return (
      <div className="container">
        <div className="receipt-modal">
          <div className="receipt-content">
            <div className="receipt-header">
              <div className="success-icon">✓</div>
              <h2>Order Confirmed!</h2>
              <p>Thank you for your purchase</p>
            </div>

            <div className="receipt-details">
              <div className="receipt-row">
                <span className="label">Order ID:</span>
                <span className="value">{receipt.orderId}</span>
              </div>
              <div className="receipt-row">
                <span className="label">Customer Name:</span>
                <span className="value">{receipt.customerName}</span>
              </div>
              <div className="receipt-row">
                <span className="label">Email:</span>
                <span className="value">{receipt.customerEmail}</span>
              </div>
              <div className="receipt-row">
                <span className="label">Date:</span>
                <span className="value">
                  {new Date(receipt.timestamp).toLocaleString()}
                </span>
              </div>
            </div>

            <div className="receipt-items">
              <h3>Order Items</h3>
              {receipt.items.map((item, index) => (
                <div key={index} className="receipt-item">
                  <span className="item-name">
                    {item.name} × {item.quantity}
                  </span>
                  <span className="item-price">
                    ${(item.price * item.quantity).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>

            <div className="receipt-total">
              <span>Total Amount:</span>
              <span className="total-amount">${receipt.totalAmount.toFixed(2)}</span>
            </div>

            <div className="receipt-footer">
              <p>A confirmation email has been sent to {receipt.customerEmail}</p>
              <button onClick={handleCloseReceipt} className="btn btn-primary">
                Continue Shopping
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="checkout-content">
        <div className="checkout-form-section">
          <h1>Checkout</h1>
          <form onSubmit={handleSubmit} className="checkout-form">
            <div className="form-section">
              <h2>Contact Information</h2>
              <div className="form-group">
                <label htmlFor="customerName">Full Name *</label>
                <input
                  type="text"
                  id="customerName"
                  name="customerName"
                  value={formData.customerName}
                  onChange={handleInputChange}
                  placeholder="John Doe"
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="customerEmail">Email Address *</label>
                <input
                  type="email"
                  id="customerEmail"
                  name="customerEmail"
                  value={formData.customerEmail}
                  onChange={handleInputChange}
                  placeholder="john@example.com"
                  required
                />
              </div>
            </div>

            <div className="form-actions">
              <button
                type="button"
                onClick={() => navigate('/cart')}
                className="btn btn-secondary"
              >
                Back to Cart
              </button>
              <button
                type="submit"
                disabled={loading}
                className="btn btn-primary"
              >
                {loading ? (
                  <>
                    <span className="btn-spinner"></span>
                    Processing...
                  </>
                ) : (
                  'Place Order'
                )}
              </button>
            </div>
          </form>
        </div>

        <div className="order-summary-section">
          <div className="order-summary">
            <h2>Order Summary</h2>
            <div className="summary-items">
              {cart.items.map((item) => (
                <div key={item.productId} className="summary-item">
                  <div className="summary-item-info">
                    <img 
                      src={item.image} 
                      alt={item.name}
                      onError={(e) => {
                        e.target.src = 'https://via.placeholder.com/60x60?text=Product';
                      }}
                    />
                    <div>
                      <p className="item-name">{item.name}</p>
                      <p className="item-quantity">Qty: {item.quantity}</p>
                    </div>
                  </div>
                  <div className="item-price">
                    ${(item.price * item.quantity).toFixed(2)}
                  </div>
                </div>
              ))}
            </div>
            <div className="summary-divider"></div>
            <div className="summary-row">
              <span>Subtotal</span>
              <span>${cart.totalAmount.toFixed(2)}</span>
            </div>
            <div className="summary-row">
              <span>Shipping</span>
              <span className="free-text">FREE</span>
            </div>
            <div className="summary-divider"></div>
            <div className="summary-row summary-total">
              <span>Total</span>
              <span>${cart.totalAmount.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Checkout;
