const express = require('express');
const router = express.Router();
const Course = require('../models/Course');
const auth = require('../middleware/auth');

// list
router.get('/', async (req,res)=>{
  const courses = await Course.find({});
  res.json(courses);
});

// create (admin)
router.post('/', auth, async (req,res)=>{
  if(req.user.role!=='admin') return res.status(403).json({message:'Only admin'});
  const { code, title, description, capacity } = req.body;
  try{
    const course = await Course.create({ code, title, description, capacity });
    res.status(201).json(course);
  }catch(e){
    res.status(400).json({message:e.message});
  }
});

module.exports = router;
