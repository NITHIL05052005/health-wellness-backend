// routes/nutrition.js
const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Food = require('../models/Food');

router.post('/', auth, async (req,res)=>{
  try {
    const data = { ...req.body, user: req.user.id };
    const f = new Food(data);
    await f.save();
    res.json(f);
  } catch(err){ console.error(err); res.status(500).send('Server error'); }
});

router.get('/', auth, async (req,res)=>{
  try {
    const { from, to } = req.query;
    const q = { user: req.user.id };
    if(from || to) q.date = {};
    if(from) q.date.$gte = new Date(from);
    if(to) q.date.$lte = new Date(to);
    const list = await Food.find(q).sort({date:-1});
    res.json(list);
  } catch(err){ console.error(err); res.status(500).send('Server error'); }
});

module.exports = router;
