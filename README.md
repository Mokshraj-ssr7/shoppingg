# 🛍️ Vibe Commerce - Full Stack E-Commerce Cart Application

A modern, full-stack shopping cart application built with React, Node.js, Express, and MongoDB for Vibe Commerce internship screening.

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Setup Instructions](#setup-instructions)
- [API Documentation](#api-documentation)
- [Screenshots](#screenshots)
- [Design Decisions](#design-decisions)
- [Bonus Features](#bonus-features)

## ✨ Features

### Core Features
- ✅ **Product Catalog**: Browse 10 mock products with images, descriptions, and prices
- ✅ **Shopping Cart**: Add, update, remove items with real-time quantity management
- ✅ **Cart Total**: Automatic calculation of subtotal and total with free shipping
- ✅ **Checkout Process**: Customer information form with email validation
- ✅ **Order Receipt**: Beautiful modal showing order confirmation with order ID and timestamp
- ✅ **Responsive Design**: Fully mobile-friendly interface (works on phones, tablets, and desktops)

### Bonus Features Implemented
- 🎯 **Database Persistence**: MongoDB integration with Mongoose ODM
- 🎯 **Error Handling**: Comprehensive error handling on both frontend and backend
- 🎯 **Toast Notifications**: Real-time feedback for user actions
- 🎯 **Loading States**: Visual feedback during API calls
- 🎯 **Form Validation**: Client and server-side validation
- 🎯 **Fallback Data**: Works without MongoDB using in-memory data
- 🎯 **Order History**: Backend API to retrieve past orders

## 🛠️ Tech Stack

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web application framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB ODM
- **CORS** - Cross-origin resource sharing
- **dotenv** - Environment variable management

### Frontend
- **React** - UI library
- **React Router** - Client-side routing
- **Axios** - HTTP client
- **React Toastify** - Toast notifications
- **CSS3** - Styling with Flexbox/Grid

## 📁 Project Structure

```
nexora/
├── backend/
│   ├── models/
│   │   ├── Product.js      # Product schema
│   │   ├── Cart.js         # Cart schema
│   │   └── Order.js        # Order schema
│   ├── routes/
│   │   ├── products.js     # Product endpoints
│   │   ├── cart.js         # Cart endpoints
│   │   └── checkout.js     # Checkout endpoints
│   ├── .env                # Environment variables
│   ├── .gitignore
│   ├── package.json
│   └── server.js           # Express server setup
│
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── Products.js      # Product listing component
│   │   │   ├── Products.css
│   │   │   ├── Cart.js          # Shopping cart component
│   │   │   ├── Cart.css
│   │   │   ├── Checkout.js      # Checkout component
│   │   │   └── Checkout.css
│   │   ├── App.js          # Main app component
│   │   ├── App.css
│   │   ├── api.js          # API service layer
│   │   ├── index.js        # React entry point
│   │   └── index.css       # Global styles
│   ├── .gitignore
│   └── package.json
│
└── README.md
```

## 🚀 Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (optional - app works without it)
- npm or yarn

### Backend Setup

1. **Navigate to backend directory**
   ```bash
   cd backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   
   The `.env` file is already created with default values:
   ```
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/vibe-commerce
   NODE_ENV=development
   ```

4. **Start MongoDB (optional)**
   
   If you have MongoDB installed locally:
   ```bash
   mongod
   ```
   
   Or use MongoDB Atlas (cloud):
   - Create a free cluster at [mongodb.com](https://www.mongodb.com/cloud/atlas)
   - Update `MONGODB_URI` in `.env` with your connection string

5. **Start the backend server**
   ```bash
   npm start
   ```
   
   Or with auto-reload:
   ```bash
   npm run dev
   ```

   Server will run on `http://localhost:5000`

### Frontend Setup

1. **Navigate to frontend directory**
   ```bash
   cd frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the React app**
   ```bash
   npm start
   ```

   App will open at `http://localhost:3000`

### Quick Start (Both Services)

Open two terminal windows:

**Terminal 1 - Backend:**
```bash
cd backend
npm install
npm start
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm install
npm start
```

## 📡 API Documentation

### Base URL
```
http://localhost:5000/api
```

### Endpoints

#### Products

**GET /api/products**
- Description: Get all products
- Response:
  ```json
  {
    "success": true,
    "count": 10,
    "products": [
      {
        "id": 1,
        "name": "Wireless Bluetooth Headphones",
        "price": 79.99,
        "description": "Premium noise-canceling headphones...",
        "image": "https://...",
        "category": "electronics",
        "stock": 50
      }
    ]
  }
  ```

**GET /api/products/:id**
- Description: Get single product
- Parameters: `id` (product ID)

#### Cart

**GET /api/cart**
- Description: Get cart with total
- Query Parameters: `userId` (optional, defaults to 'guest-user')
- Response:
  ```json
  {
    "success": true,
    "cart": {
      "items": [...],
      "totalAmount": 159.98,
      "itemCount": 3
    }
  }
  ```

**POST /api/cart**
- Description: Add item to cart
- Body:
  ```json
  {
    "productId": 1,
    "quantity": 1,
    "userId": "guest-user"
  }
  ```

**PUT /api/cart/:id**
- Description: Update cart item quantity
- Parameters: `id` (product ID)
- Query Parameters: `userId`
- Body:
  ```json
  {
    "quantity": 2
  }
  ```

**DELETE /api/cart/:id**
- Description: Remove item from cart
- Parameters: `id` (product ID)
- Query Parameters: `userId`

**DELETE /api/cart**
- Description: Clear entire cart
- Query Parameters: `userId`

#### Checkout

**POST /api/checkout**
- Description: Process checkout and create order
- Body:
  ```json
  {
    "customerName": "John Doe",
    "customerEmail": "john@example.com",
    "cartItems": [...],
    "userId": "guest-user"
  }
  ```
- Response:
  ```json
  {
    "success": true,
    "message": "Order placed successfully",
    "receipt": {
      "orderId": "ORD-1698765432-ABC123",
      "customerName": "John Doe",
      "customerEmail": "john@example.com",
      "items": [...],
      "totalAmount": 159.98,
      "timestamp": "2025-10-29T10:30:00.000Z",
      "status": "completed"
    }
  }
  ```

**GET /api/checkout/orders** (Bonus)
- Description: Get all orders
- Response: List of all orders

**GET /api/checkout/orders/:orderId** (Bonus)
- Description: Get specific order by ID
- Parameters: `orderId`

## 📸 Screenshots

### Products Page
![Products Page](screenshots/products.png)
*Browse through 10 curated products with beautiful images and descriptions*

### Shopping Cart
![Shopping Cart](screenshots/cart.png)
*Manage your cart items with quantity controls and instant total updates*

### Checkout Page
![Checkout Page](screenshots/checkout.png)
*Secure checkout with customer information form and order summary*

### Order Receipt
![Order Receipt](screenshots/receipt.png)
*Beautiful confirmation modal with order details and unique order ID*

### Mobile Responsive
![Mobile View](screenshots/mobile.png)
*Fully responsive design works perfectly on all devices*

## 💡 Design Decisions

### Architecture

1. **Separation of Concerns**
   - Backend and frontend are completely separated
   - REST API allows for future mobile app integration
   - Clean component structure in React

2. **Database Strategy**
   - MongoDB for flexible schema and scalability
   - Fallback to in-memory data if DB is unavailable
   - Guest user system (can be extended to real authentication)

3. **State Management**
   - React hooks (useState, useEffect) for simple state management
   - Prop drilling avoided by using callback functions
   - API layer separated for maintainability

### UI/UX Decisions

1. **Color Scheme**
   - Purple gradient (indigo) for modern, vibrant feel
   - Clean white cards with subtle shadows
   - Green for success states, red for errors

2. **Responsive Design**
   - Mobile-first approach
   - CSS Grid for product layout
   - Flexbox for component internals
   - Breakpoints at 480px, 768px, 1024px

3. **User Feedback**
   - Toast notifications for all actions
   - Loading spinners during API calls
   - Disabled states on buttons
   - Smooth animations and transitions

### Error Handling

1. **Frontend**
   - Try-catch blocks for all API calls
   - User-friendly error messages
   - Form validation before submission
   - Fallback images for broken product images

2. **Backend**
   - Input validation on all endpoints
   - Proper HTTP status codes
   - Error middleware for consistent responses
   - Database connection error handling

## 🎁 Bonus Features

### Implemented

1. ✅ **MongoDB Persistence**: Full database integration with automatic fallback
2. ✅ **Error Handling**: Comprehensive error handling throughout the application
3. ✅ **Order History API**: Backend endpoints to retrieve past orders
4. ✅ **Toast Notifications**: Real-time user feedback
5. ✅ **Loading States**: Visual feedback during asynchronous operations
6. ✅ **Form Validation**: Client and server-side validation
7. ✅ **Stock Display**: Shows remaining stock for products
8. ✅ **Responsive Images**: Optimized images with error handling
9. ✅ **Cart Persistence**: Cart data persists across page refreshes
10. ✅ **Clear Cart**: Functionality to clear all items at once

### Future Enhancements

- User authentication with JWT
- Product search and filtering
- Payment gateway integration (Stripe/PayPal)
- Product reviews and ratings
- Wishlist functionality
- Order tracking
- Admin dashboard for product management
- Email notifications for orders
- Product categories and pagination
- Integration with Fake Store API

## 🧪 Testing

### Manual Testing Checklist

Backend:
- ✅ GET /api/products returns all products
- ✅ POST /api/cart adds items to cart
- ✅ GET /api/cart retrieves cart with correct total
- ✅ PUT /api/cart/:id updates quantities
- ✅ DELETE /api/cart/:id removes items
- ✅ POST /api/checkout creates orders and clears cart
- ✅ Error handling for invalid inputs

Frontend:
- ✅ Products display correctly with images
- ✅ Add to cart updates cart count
- ✅ Cart page shows all items with correct prices
- ✅ Quantity controls work properly
- ✅ Remove button deletes items
- ✅ Checkout form validates inputs
- ✅ Receipt modal displays after checkout
- ✅ Responsive design on mobile devices

## 🚀 Deployment

### Backend Deployment (Heroku/Railway)

1. Create `Procfile`:
   ```
   web: node server.js
   ```

2. Push to Git and deploy:
   ```bash
   git push heroku main
   ```

3. Set environment variables in platform dashboard

### Frontend Deployment (Vercel/Netlify)

1. Build the production version:
   ```bash
   npm run build
   ```

2. Deploy the `build` folder

3. Set environment variable:
   ```
   REACT_APP_API_URL=https://your-backend-url.com/api
   ```

## 👨‍💻 Developer Notes

### Code Quality
- Clean, readable code with comments
- Consistent naming conventions
- Modular component structure
- Reusable CSS classes
- Proper error handling

### Performance
- Optimized images
- Lazy loading potential
- Minimal re-renders
- Efficient state updates

### Security
- Input validation
- SQL injection prevention (NoSQL)
- CORS configuration
- Environment variables for secrets

## 📞 Support

For any questions or issues:
- Check the API documentation above
- Review the code comments
- Test with MongoDB or without (fallback mode)

## 📝 License

This project is created for internship screening purposes.

---

**Built with ❤️ for Vibe Commerce Internship Screening**

**Timeline**: Completed within 48 hours
**Date**: October 29, 2025
