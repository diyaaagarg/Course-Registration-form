const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Course = require('../models/Course');
const Registration = require('../models/Registration');

// register for course
router.post('/:courseId/register', auth, async (req,res)=>{
  if(req.user.role !== 'student') return res.status(403).json({message:'Only students can register'});
  const courseId = req.params.courseId;
  const course = await Course.findById(courseId);
  if(!course) return res.status(404).json({message:'Course not found'});
  if(course.seatsTaken >= course.capacity) return res.status(400).json({message:'Course full'});
  try{
    const reg = await Registration.create({ student: req.user._id, course: course._id });
    course.seatsTaken += 1;
    await course.save();
    res.status(201).json(reg);
  }catch(e){
    if(e.code===11000) return res.status(400).json({message:'Already registered'});
    res.status(500).json({message:'Server error'});
  }
});

// list my registrations
router.get('/me', auth, async (req,res)=>{
  const regs = await Registration.find({ student: req.user._id }).populate('course');
  res.json(regs);
});

module.exports = router;
