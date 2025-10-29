import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Products API
export const getProducts = () => api.get('/products');
export const getProduct = (id) => api.get(`/products/${id}`);

// Cart API
export const getCart = (userId = 'guest-user') => api.get(`/cart?userId=${userId}`);
export const addToCart = (productId, quantity = 1, userId = 'guest-user') => 
  api.post('/cart', { productId, quantity, userId });
export const updateCartItem = (productId, quantity, userId = 'guest-user') => 
  api.put(`/cart/${productId}?userId=${userId}`, { quantity });
export const removeFromCart = (productId, userId = 'guest-user') => 
  api.delete(`/cart/${productId}?userId=${userId}`);
export const clearCart = (userId = 'guest-user') => 
  api.delete(`/cart?userId=${userId}`);

// Checkout API
export const checkout = (checkoutData) => api.post('/checkout', checkoutData);
export const getOrders = () => api.get('/checkout/orders');
export const getOrder = (orderId) => api.get(`/checkout/orders/${orderId}`);

export default api;
