import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// Import models
import User from '../models/User.js';
import HealthLog from '../models/HealthLog.js';
import Food from '../models/Food.js';

// MongoDB Connection
let isConnected = false;

const connectDB = async () => {
  if (isConnected) {
    return;
  }

  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/annapurna', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    isConnected = true;
    console.log('MongoDB connected');
  } catch (err) {
    console.log('MongoDB connection error:', err);
  }
};

// Auth routes inline
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

app.post('/api/auth/signup', async (req, res) => {
  await connectDB();
  try {
    const { name, email, password, age, gender } = req.body;
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: 'User already exists' });
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = new User({ name, email, password: hashedPassword, age, gender });
    await user.save();
    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET || 'annapurna_secret_key_2024', { expiresIn: '7d' });
    res.status(201).json({ token, userId: user._id, message: 'User created successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

app.post('/api/auth/login', async (req, res) => {
  await connectDB();
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }
    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET || 'annapurna_secret_key_2024', { expiresIn: '7d' });
    res.json({ token, userId: user._id, message: 'Login successful' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Auth middleware
const authMiddleware = (req, res, next) => {
  const token = req.header('Authorization')?.replace('Bearer ', '');
  if (!token) {
    return res.status(401).json({ message: 'No token, authorization denied' });
  }
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'annapurna_secret_key_2024');
    req.userId = decoded.userId;
    next();
  } catch (err) {
    res.status(401).json({ message: 'Token is not valid' });
  }
};

// User routes
app.get('/api/user/profile', authMiddleware, async (req, res) => {
  await connectDB();
  try {
    const user = await User.findById(req.userId).select('-password');
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

app.put('/api/user/profile', authMiddleware, async (req, res) => {
  await connectDB();
  try {
    const { height, weight, activityLevel, diseases } = req.body;
    const user = await User.findByIdAndUpdate(
      req.userId,
      { height, weight, activityLevel, diseases },
      { new: true }
    ).select('-password');
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Food routes
app.get('/api/food/featured', async (req, res) => {
  await connectDB();
  try {
    const foods = await Food.find().limit(6);
    res.json(foods);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

app.get('/api/food/recommend/:disease', authMiddleware, async (req, res) => {
  await connectDB();
  try {
    const { disease } = req.params;
    const foods = await Food.find({ diseases: { $regex: disease, $options: 'i' } });
    res.json(foods);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

app.get('/api/food', async (req, res) => {
  await connectDB();
  try {
    const foods = await Food.find();
    res.json(foods);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Health routes
app.post('/api/health/log', authMiddleware, async (req, res) => {
  await connectDB();
  try {
    const { weight, calories, waterIntake, sleep, steps } = req.body;
    const log = new HealthLog({
      userId: req.userId,
      weight,
      calories,
      waterIntake,
      sleep,
      steps
    });
    await log.save();
    res.status(201).json(log);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

app.get('/api/health/logs', authMiddleware, async (req, res) => {
  await connectDB();
  try {
    const logs = await HealthLog.find({ userId: req.userId }).sort({ date: -1 }).limit(30);
    res.json(logs);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

app.get('/api/health/stats', authMiddleware, async (req, res) => {
  await connectDB();
  try {
    const latestLog = await HealthLog.findOne({ userId: req.userId }).sort({ date: -1 });
    res.json(latestLog || {});
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

export default app;
