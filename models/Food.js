// models/Food.js
const mongoose = require('mongoose');

const foodSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref:'User', required:true },
  name: { type: String, required:true },
  calories: { type: Number, required:true },
  protein: Number,
  carbs: Number,
  fat: Number,
  micronutrients: Object,
  date: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Food', foodSchema);
