// routes/exercises.js
const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Exercise = require('../models/Exercise');

// create log
router.post('/', auth, async (req,res)=>{
  try{
    const data = { ...req.body, user: req.user.id };
    const e = new Exercise(data);
    await e.save();
    res.json(e);
  } catch(err){ console.error(err); res.status(500).send('Server error'); }
});

// list user's exercises (optionally query date range)
router.get('/', auth, async (req,res)=>{
  try{
    const { from, to } = req.query;
    const q = { user: req.user.id };
    if(from || to) q.date = {};
    if(from) q.date.$gte = new Date(from);
    if(to) q.date.$lte = new Date(to);
    const list = await Exercise.find(q).sort({date:-1});
    res.json(list);
  } catch(err){ console.error(err); res.status(500).send('Server error'); }
});

module.exports = router;
