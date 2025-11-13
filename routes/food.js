import express from 'express';
import Food from '../models/Food.js';
import { authMiddleware } from '../middleware/auth.js';

const router = express.Router();

// Get featured foods
router.get('/featured', async (req, res) => {
  try {
    const foods = await Food.find().limit(6);
    res.json(foods);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get food recommendations by disease
router.get('/recommend/:disease', authMiddleware, async (req, res) => {
  try {
    const { disease } = req.params;
    const foods = await Food.find({ diseases: { $regex: disease, $options: 'i' } });
    res.json(foods);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get all foods
router.get('/', async (req, res) => {
  try {
    const foods = await Food.find();
    res.json(foods);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Seed initial food data
router.post('/seed', async (req, res) => {
  try {
    const foodData = [
      {
        name: 'Turmeric Golden Milk',
        category: 'Beverage',
        benefits: ['Anti-inflammatory', 'Boosts immunity', 'Aids digestion'],
        diseases: ['Arthritis', 'Cold', 'Flu', 'Inflammation'],
        ingredients: ['Turmeric', 'Milk', 'Honey', 'Black Pepper'],
        preparation: 'Heat milk, add turmeric and black pepper, stir well, add honey before serving.',
        ayurvedicProperties: {
          dosha: ['Vata', 'Kapha'],
          rasa: 'Bitter, Pungent',
          virya: 'Heating'
        },
        imageUrl: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d'
      },
      {
        name: 'Triphala Churna',
        category: 'Herbal Remedy',
        benefits: ['Detoxification', 'Digestive health', 'Weight management'],
        diseases: ['Constipation', 'Obesity', 'Digestive disorders'],
        ingredients: ['Amalaki', 'Bibhitaki', 'Haritaki'],
        preparation: 'Mix 1 tsp powder in warm water, consume before bed.',
        ayurvedicProperties: {
          dosha: ['Vata', 'Pitta', 'Kapha'],
          rasa: 'All six tastes',
          virya: 'Neutral'
        },
        imageUrl: 'https://images.unsplash.com/photo-1505253716362-afaea1d3d1af'
      },
      {
        name: 'Ashwagandha Latte',
        category: 'Beverage',
        benefits: ['Reduces stress', 'Improves sleep', 'Enhances vitality'],
        diseases: ['Anxiety', 'Insomnia', 'Fatigue'],
        ingredients: ['Ashwagandha powder', 'Almond milk', 'Cinnamon', 'Honey'],
        preparation: 'Blend ashwagandha with warm almond milk, add cinnamon and honey.',
        ayurvedicProperties: {
          dosha: ['Vata', 'Kapha'],
          rasa: 'Bitter, Astringent',
          virya: 'Heating'
        },
        imageUrl: 'https://images.unsplash.com/photo-1517487881594-2787fef5ebf7'
      },
      {
        name: 'Amla Juice',
        category: 'Juice',
        benefits: ['Rich in Vitamin C', 'Hair health', 'Skin glow'],
        diseases: ['Hair loss', 'Acne', 'Vitamin deficiency'],
        ingredients: ['Fresh Amla', 'Water', 'Honey'],
        preparation: 'Blend amla with water, strain and add honey.',
        ayurvedicProperties: {
          dosha: ['Pitta', 'Kapha'],
          rasa: 'Sour, Astringent',
          virya: 'Cooling'
        },
        imageUrl: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba'
      },
      {
        name: 'Khichdi',
        category: 'Main Course',
        benefits: ['Easy to digest', 'Balances all doshas', 'Detoxifying'],
        diseases: ['Digestive issues', 'Fever', 'General weakness'],
        ingredients: ['Rice', 'Moong dal', 'Turmeric', 'Cumin', 'Ghee'],
        preparation: 'Cook rice and dal together with spices and ghee until soft.',
        ayurvedicProperties: {
          dosha: ['Vata', 'Pitta', 'Kapha'],
          rasa: 'Sweet',
          virya: 'Neutral'
        },
        imageUrl: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe'
      },
      {
        name: 'Ginger Tea',
        category: 'Beverage',
        benefits: ['Improves digestion', 'Relieves nausea', 'Anti-inflammatory'],
        diseases: ['Nausea', 'Cold', 'Indigestion'],
        ingredients: ['Fresh ginger', 'Water', 'Lemon', 'Honey'],
        preparation: 'Boil ginger in water for 10 minutes, add lemon and honey.',
        ayurvedicProperties: {
          dosha: ['Vata', 'Kapha'],
          rasa: 'Pungent',
          virya: 'Heating'
        },
        imageUrl: 'https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9'
      }
    ];

    await Food.deleteMany({});
    await Food.insertMany(foodData);
    res.json({ message: 'Food data seeded successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

export default router;
