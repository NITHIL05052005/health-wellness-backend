// models/Goal.js
const mongoose = require('mongoose');

const goalSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref:'User', required:true },
  title: String,
  type: { type: String }, // steps, workouts_per_week, calorie_limit etc
  target: Number,
  unit: String,
  startDate: Date,
  endDate: Date,
  progress: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Goal', goalSchema);
