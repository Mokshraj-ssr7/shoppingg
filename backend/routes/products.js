const express = require('express');
const router = express.Router();
const Product = require('../models/Product');

// Mock product data
const mockProducts = [
  {
    id: 1,
    name: "Wireless Bluetooth Headphones",
    price: 79.99,
    description: "Premium noise-canceling headphones with 30-hour battery life",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500",
    category: "electronics",
    stock: 50
  },
  {
    id: 2,
    name: "Smart Fitness Watch",
    price: 199.99,
    description: "Track your health and fitness with GPS and heart rate monitor",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500",
    category: "electronics",
    stock: 30
  },
  {
    id: 3,
    name: "Leather Laptop Bag",
    price: 89.99,
    description: "Professional leather bag fits up to 15-inch laptops",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500",
    category: "accessories",
    stock: 25
  },
  {
    id: 4,
    name: "Portable Phone Charger",
    price: 34.99,
    description: "20000mAh power bank with fast charging capability",
    image: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=500",
    category: "electronics",
    stock: 100
  },
  {
    id: 5,
    name: "Stainless Steel Water Bottle",
    price: 24.99,
    description: "Insulated bottle keeps drinks cold for 24 hours",
    image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=500",
    category: "lifestyle",
    stock: 75
  },
  {
    id: 6,
    name: "Wireless Mouse",
    price: 29.99,
    description: "Ergonomic wireless mouse with precision tracking",
    image: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=500",
    category: "electronics",
    stock: 60
  },
  {
    id: 7,
    name: "USB-C Hub Adapter",
    price: 49.99,
    description: "Multi-port adapter with HDMI, USB 3.0, and SD card reader",
    image: "https://images.unsplash.com/photo-1625948515291-69613efd103f?w=500",
    category: "electronics",
    stock: 40
  },
  {
    id: 8,
    name: "Desk Organizer Set",
    price: 39.99,
    description: "Bamboo desk organizer with multiple compartments",
    image: "https://images.unsplash.com/photo-1584707991869-7f8b9d8d5bb7?w=500",
    category: "office",
    stock: 55
  },
  {
    id: 9,
    name: "LED Desk Lamp",
    price: 44.99,
    description: "Adjustable LED lamp with touch control and USB charging port",
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500",
    category: "office",
    stock: 35
  },
  {
    id: 10,
    name: "Wireless Keyboard",
    price: 69.99,
    description: "Mechanical keyboard with RGB backlight and wireless connectivity",
    image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500",
    category: "electronics",
    stock: 45
  }
];

// Initialize products in database
const initializeProducts = async () => {
  try {
    const count = await Product.countDocuments();
    if (count === 0) {
      await Product.insertMany(mockProducts);
      console.log('✅ Products initialized in database');
    }
  } catch (error) {
    console.log('Using mock products data');
  }
};

initializeProducts();

// GET /api/products - Get all products
router.get('/', async (req, res) => {
  try {
    let products = await Product.find();
    
    // Fallback to mock data if DB is empty
    if (products.length === 0) {
      products = mockProducts;
    }
    
    res.json({
      success: true,
      count: products.length,
      products: products
    });
  } catch (error) {
    console.error('Error fetching products:', error);
    // Return mock products as fallback
    res.json({
      success: true,
      count: mockProducts.length,
      products: mockProducts
    });
  }
});

// GET /api/products/:id - Get single product
router.get('/:id', async (req, res) => {
  try {
    const productId = parseInt(req.params.id);
    let product = await Product.findOne({ id: productId });
    
    // Fallback to mock data
    if (!product) {
      product = mockProducts.find(p => p.id === productId);
    }
    
    if (product) {
      res.json({
        success: true,
        product: product
      });
    } else {
      res.status(404).json({
        success: false,
        message: 'Product not found'
      });
    }
  } catch (error) {
    console.error('Error fetching product:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching product',
      error: error.message
    });
  }
});

module.exports = router;
