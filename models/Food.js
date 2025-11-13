import mongoose from 'mongoose';

const foodSchema = new mongoose.Schema({
  name: { type: String, required: true },
  category: { type: String },
  benefits: [{ type: String }],
  diseases: [{ type: String }],
  ingredients: [{ type: String }],
  preparation: { type: String },
  ayurvedicProperties: {
    dosha: [{ type: String }],
    rasa: { type: String },
    virya: { type: String }
  },
  imageUrl: { type: String }
});

export default mongoose.model('Food', foodSchema);
