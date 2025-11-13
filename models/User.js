import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  age: { type: Number },
  gender: { type: String },
  height: { type: Number },
  weight: { type: Number },
  activityLevel: { type: String },
  diseases: [{ type: String }],
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model('User', userSchema);
