// routes/goals.js
const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Goal = require('../models/Goal');

router.post('/', auth, async (req,res)=>{
  try {
    const data = { ...req.body, user: req.user.id };
    const goal = new Goal(data);
    await goal.save();
    res.json(goal);
  } catch(err){ console.error(err); res.status(500).send('Server error'); }
});

router.get('/', auth, async (req,res)=>{
  try {
    const goals = await Goal.find({ user: req.user.id }).sort({createdAt:-1});
    res.json(goals);
  } catch(err){ console.error(err); res.status(500).send('Server error'); }
});

router.put('/:id', auth, async (req,res)=>{
  try {
    const updated = await Goal.findOneAndUpdate({ _id:req.params.id, user:req.user.id }, req.body, { new:true });
    res.json(updated);
  } catch(err){ console.error(err); res.status(500).send('Server error'); }
});

router.delete('/:id', auth, async (req,res)=>{
  try {
    await Goal.findOneAndDelete({ _id:req.params.id, user:req.user.id });
    res.json({ msg:'Deleted' });
  } catch(err){ console.error(err); res.status(500).send('Server error'); }
});

module.exports = router;
