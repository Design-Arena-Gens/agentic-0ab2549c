import express from 'express';
import HealthLog from '../models/HealthLog.js';
import { authMiddleware } from '../middleware/auth.js';

const router = express.Router();

router.post('/log', authMiddleware, async (req, res) => {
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

router.get('/logs', authMiddleware, async (req, res) => {
  try {
    const logs = await HealthLog.find({ userId: req.userId }).sort({ date: -1 }).limit(30);
    res.json(logs);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

router.get('/stats', authMiddleware, async (req, res) => {
  try {
    const latestLog = await HealthLog.findOne({ userId: req.userId }).sort({ date: -1 });
    res.json(latestLog || {});
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

export default router;
