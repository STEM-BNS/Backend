require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const authRoutes = require('./routes/auth');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// API Routes
app.use('/api/auth', authRoutes);

// Health check endpoint
app.get('/', (req, res) => {
  res.json({ message: 'STEMify API Server is running' });
});

// MongoDB connection
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/stemify';

mongoose.connect(MONGODB_URI)
  .then(() => {
    console.log('✓ Connected to MongoDB');
    app.listen(PORT, () => {
      const url = process.env.RAILWAY_PUBLIC_DOMAIN || `http://localhost:${PORT}`;
      console.log(`✓ STEMify server running on port ${PORT}`);
      console.log(`  - API: ${url}`);
      console.log(`  - Sign up: ${url}/api/auth/signup`);
      console.log(`  - Sign in: ${url}/api/auth/signin`);
    });
  })
  .catch((err) => {
    console.error('MongoDB connection error:', err.message);
    console.log('\nMake sure you have:');
    console.log('1. Created a free MongoDB Atlas account at https://www.mongodb.com/cloud/atlas');
    console.log('2. Created a cluster and got your connection string');
    console.log('3. Set MONGODB_URI environment variable in Railway');
    process.exit(1);
  });

