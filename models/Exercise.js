// models/Exercise.js
const mongoose = require('mongoose');

const exerciseSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref:'User', required:true },
  type: { type: String, required:true }, // running, cycling, strength
  durationMin: { type: Number, required:true },
  distanceKm: { type: Number, default: 0 },
  calories: { type: Number, default: 0 },
  notes: String,
  date: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Exercise', exerciseSchema);
