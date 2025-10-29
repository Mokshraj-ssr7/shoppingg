# 🚀 Quick Setup Guide 
#mokshraj

This guide will help you set up and run the Vibe Commerce application in under 5 minutes.

## Prerequisites

Make sure you have these installed:
- **Node.js** (v14 or higher) - [Download here](https://nodejs.org/)
- **npm** (comes with Node.js)
- **MongoDB** (optional) - [Download here](https://www.mongodb.com/try/download/community)

Check if installed:
```bash
node --version
npm --version
```

## Step-by-Step Setup

### 1. Backend Setup

Open a terminal/command prompt:

```bash
# Navigate to backend folder
cd backend

# Install dependencies (this may take 1-2 minutes)
npm install

# Start the server
npm start
```

You should see:
```
✅ MongoDB connected successfully
🚀 Server running on port 5000
```

**Note:** If MongoDB is not installed, the server will still work with in-memory data. You'll see a warning but the app will function normally.

### 2. Frontend Setup

Open a **NEW** terminal/command prompt (keep the backend running):

```bash
# Navigate to frontend folder
cd frontend

# Install dependencies (this may take 2-3 minutes)
npm install

# Start the React app
npm start
```

The browser should automatically open to `http://localhost:3000`

If it doesn't, manually open your browser and go to:
```
http://localhost:3000
```

## 🎉 You're Ready!

You should now see:
- Backend running on: `http://localhost:5000`
- Frontend running on: `http://localhost:3000`

## Testing the Application

1. **Browse Products**: You'll see 10 products on the home page
2. **Add to Cart**: Click "Add to Cart" on any product
3. **View Cart**: Click the cart icon in the header
4. **Update Quantities**: Use + and - buttons
5. **Checkout**: Fill in your details and place an order
6. **View Receipt**: See your order confirmation

## Common Issues & Solutions

### Issue: Port 5000 already in use
**Solution:** Change the port in `backend/.env`:
```
PORT=5001
```
Then update the frontend to use the new port.

### Issue: Port 3000 already in use
**Solution:** The terminal will ask if you want to use another port. Type 'Y' and press Enter.

### Issue: MongoDB connection failed
**Solution:** This is OK! The app will work with in-memory data. Products will reset when you restart the server.

### Issue: Cannot find module errors
**Solution:** Make sure you ran `npm install` in both backend and frontend folders:
```bash
cd backend && npm install
cd ../frontend && npm install
```

### Issue: Blank page or errors in browser
**Solution:**
1. Check browser console (F12) for errors
2. Make sure backend is running (check terminal)
3. Try refreshing the page (Ctrl+R or Cmd+R)
4. Clear browser cache and cookies

## Environment Variables

The backend `.env` file has default values:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/vibe-commerce
NODE_ENV=development
```

You can modify these if needed.

## Using MongoDB Atlas (Cloud Database)

If you want to use MongoDB Atlas instead of local MongoDB:

1. Go to [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free account
3. Create a new cluster (free tier)
4. Get your connection string
5. Update `backend/.env`:
```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/vibe-commerce
```

## Stopping the Application

To stop the servers:
1. Go to each terminal
2. Press `Ctrl + C` (Windows/Linux) or `Cmd + C` (Mac)

## Useful Commands

### Backend Commands
```bash
npm start       # Start the server
npm run dev     # Start with auto-reload (needs nodemon)
```

### Frontend Commands
```bash
npm start       # Start development server
npm run build   # Create production build
npm test        # Run tests
```

## Testing API Endpoints

You can test the backend API using:
- **Browser**: Visit `http://localhost:5000/api/products`
- **Postman**: Import and test all endpoints
- **curl**: 
  ```bash
  curl http://localhost:5000/api/products
  ```

## Project Structure Quick Reference

```
nexora/
├── backend/              # Node.js/Express backend
│   ├── models/          # MongoDB models
│   ├── routes/          # API endpoints
│   ├── server.js        # Main server file
│   └── package.json
│
├── frontend/            # React frontend
│   ├── src/
│   │   ├── components/  # React components
│   │   ├── App.js       # Main app
│   │   └── api.js       # API calls
│   └── package.json
│
└── README.md            # Main documentation
```

## Next Steps

1. ✅ Browse the products
2. ✅ Add items to cart
3. ✅ Test the checkout flow
4. ✅ Try on mobile (resize browser)
5. ✅ Check the code quality
6. ✅ Read the README.md for full details

## Getting Help

If you encounter any issues:
1. Check the terminal for error messages
2. Check browser console (F12)
3. Read the main README.md
4. Check that both servers are running

## Recording Demo Video

When ready to record your demo:
1. Make sure both servers are running
2. Clear any test data (restart servers)
3. Follow the DEMO_SCRIPT.md
4. Use Loom or similar tool
5. Keep it under 2 minutes

---

**Good luck with your internship! 🌟**
