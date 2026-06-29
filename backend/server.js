const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config(); // Yeh aapki .env file ko read karega

const app = express();

// Middleware
app.use(express.json());
app.use(cors());

// Routes - Dhyan dein ki 'routes' folder aur 'auth.js' file bani honi chahiye
app.use('/api/auth', require('./routes/auth'));

// Test Route (Check karne ke liye ki backend chal raha hai ya nahi)
app.get('/', (req, res) => {
  res.send('Backend Server is Running Smoothly!');
});

// Connect to MongoDB
const mongoURI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/jobportal';
mongoose.connect(mongoURI)
  .then(() => console.log('✅ MongoDB Connected Successfully!'))
  .catch(err => console.log('❌ MongoDB Connection Error:', err));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));