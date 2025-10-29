const express = require('express');
const router = express.Router();
const Cart = require('../models/Cart');
const Product = require('../models/Product');

// Mock products for fallback
const mockProducts = [
  { id: 1, name: "Wireless Bluetooth Headphones", price: 79.99, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500" },
  { id: 2, name: "Smart Fitness Watch", price: 199.99, image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500" },
  { id: 3, name: "Leather Laptop Bag", price: 89.99, image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500" },
  { id: 4, name: "Portable Phone Charger", price: 34.99, image: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=500" },
  { id: 5, name: "Stainless Steel Water Bottle", price: 24.99, image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=500" },
  { id: 6, name: "Wireless Mouse", price: 29.99, image: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=500" },
  { id: 7, name: "USB-C Hub Adapter", price: 49.99, image: "https://images.unsplash.com/photo-1625948515291-69613efd103f?w=500" },
  { id: 8, name: "Desk Organizer Set", price: 39.99, image: "https://images.unsplash.com/photo-1584707991869-7f8b9d8d5bb7?w=500" },
  { id: 9, name: "LED Desk Lamp", price: 44.99, image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500" },
  { id: 10, name: "Wireless Keyboard", price: 69.99, image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500" }
];

// Helper function to get product info
const getProductInfo = async (productId) => {
  try {
    let product = await Product.findOne({ id: productId });
    if (!product) {
      product = mockProducts.find(p => p.id === productId);
    }
    return product;
  } catch (error) {
    return mockProducts.find(p => p.id === productId);
  }
};

// Helper function to calculate cart total
const calculateTotal = (items) => {
  return items.reduce((total, item) => total + (item.price * item.quantity), 0);
};

// GET /api/cart - Get cart with total
router.get('/', async (req, res) => {
  try {
    const userId = req.query.userId || 'guest-user';
    let cart = await Cart.findOne({ userId });
    
    if (!cart) {
      cart = { userId, items: [], totalAmount: 0 };
    }
    
    // Recalculate total
    cart.totalAmount = calculateTotal(cart.items);
    
    res.json({
      success: true,
      cart: {
        items: cart.items,
        totalAmount: parseFloat(cart.totalAmount.toFixed(2)),
        itemCount: cart.items.reduce((sum, item) => sum + item.quantity, 0)
      }
    });
  } catch (error) {
    console.error('Error fetching cart:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching cart',
      error: error.message
    });
  }
});

// POST /api/cart - Add item to cart
router.post('/', async (req, res) => {
  try {
    const { productId, quantity = 1 } = req.body;
    const userId = req.body.userId || 'guest-user';
    
    // Validation
    if (!productId) {
      return res.status(400).json({
        success: false,
        message: 'Product ID is required'
      });
    }
    
    if (quantity < 1) {
      return res.status(400).json({
        success: false,
        message: 'Quantity must be at least 1'
      });
    }
    
    // Get product information
    const product = await getProductInfo(productId);
    
    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found'
      });
    }
    
    // Find or create cart
    let cart = await Cart.findOne({ userId });
    
    if (!cart) {
      cart = new Cart({ userId, items: [] });
    }
    
    // Check if item already exists in cart
    const existingItemIndex = cart.items.findIndex(item => item.productId === productId);
    
    if (existingItemIndex > -1) {
      // Update quantity
      cart.items[existingItemIndex].quantity += quantity;
    } else {
      // Add new item
      cart.items.push({
        productId: product.id,
        name: product.name,
        price: product.price,
        quantity: quantity,
        image: product.image || ''
      });
    }
    
    // Calculate total
    cart.totalAmount = calculateTotal(cart.items);
    
    await cart.save();
    
    res.json({
      success: true,
      message: 'Item added to cart',
      cart: {
        items: cart.items,
        totalAmount: parseFloat(cart.totalAmount.toFixed(2)),
        itemCount: cart.items.reduce((sum, item) => sum + item.quantity, 0)
      }
    });
  } catch (error) {
    console.error('Error adding to cart:', error);
    res.status(500).json({
      success: false,
      message: 'Error adding item to cart',
      error: error.message
    });
  }
});

// PUT /api/cart/:id - Update cart item quantity
router.put('/:id', async (req, res) => {
  try {
    const productId = parseInt(req.params.id);
    const { quantity } = req.body;
    const userId = req.query.userId || 'guest-user';
    
    if (quantity < 1) {
      return res.status(400).json({
        success: false,
        message: 'Quantity must be at least 1'
      });
    }
    
    let cart = await Cart.findOne({ userId });
    
    if (!cart) {
      return res.status(404).json({
        success: false,
        message: 'Cart not found'
      });
    }
    
    const itemIndex = cart.items.findIndex(item => item.productId === productId);
    
    if (itemIndex === -1) {
      return res.status(404).json({
        success: false,
        message: 'Item not found in cart'
      });
    }
    
    cart.items[itemIndex].quantity = quantity;
    cart.totalAmount = calculateTotal(cart.items);
    
    await cart.save();
    
    res.json({
      success: true,
      message: 'Cart updated',
      cart: {
        items: cart.items,
        totalAmount: parseFloat(cart.totalAmount.toFixed(2)),
        itemCount: cart.items.reduce((sum, item) => sum + item.quantity, 0)
      }
    });
  } catch (error) {
    console.error('Error updating cart:', error);
    res.status(500).json({
      success: false,
      message: 'Error updating cart',
      error: error.message
    });
  }
});

// DELETE /api/cart/:id - Remove item from cart
router.delete('/:id', async (req, res) => {
  try {
    const productId = parseInt(req.params.id);
    const userId = req.query.userId || 'guest-user';
    
    let cart = await Cart.findOne({ userId });
    
    if (!cart) {
      return res.status(404).json({
        success: false,
        message: 'Cart not found'
      });
    }
    
    const initialLength = cart.items.length;
    cart.items = cart.items.filter(item => item.productId !== productId);
    
    if (cart.items.length === initialLength) {
      return res.status(404).json({
        success: false,
        message: 'Item not found in cart'
      });
    }
    
    cart.totalAmount = calculateTotal(cart.items);
    await cart.save();
    
    res.json({
      success: true,
      message: 'Item removed from cart',
      cart: {
        items: cart.items,
        totalAmount: parseFloat(cart.totalAmount.toFixed(2)),
        itemCount: cart.items.reduce((sum, item) => sum + item.quantity, 0)
      }
    });
  } catch (error) {
    console.error('Error removing from cart:', error);
    res.status(500).json({
      success: false,
      message: 'Error removing item from cart',
      error: error.message
    });
  }
});

// DELETE /api/cart - Clear entire cart
router.delete('/', async (req, res) => {
  try {
    const userId = req.query.userId || 'guest-user';
    
    let cart = await Cart.findOne({ userId });
    
    if (cart) {
      cart.items = [];
      cart.totalAmount = 0;
      await cart.save();
    }
    
    res.json({
      success: true,
      message: 'Cart cleared',
      cart: {
        items: [],
        totalAmount: 0,
        itemCount: 0
      }
    });
  } catch (error) {
    console.error('Error clearing cart:', error);
    res.status(500).json({
      success: false,
      message: 'Error clearing cart',
      error: error.message
    });
  }
});

module.exports = router;
