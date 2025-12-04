// simple seed script to create an admin and sample courses
const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();
const User = require('./models/User');
const Course = require('./models/Course');
const bcrypt = require('bcrypt');

async function run(){
  await mongoose.connect(process.env.MONGO_URI);
  console.log('connected');
  await User.deleteMany({});
  await Course.deleteMany({});
  const hash = await bcrypt.hash('adminpass', 10);
  const admin = await User.create({ name:'Admin', email:'admin@example.com', password:hash, role:'admin' });
  console.log('created admin', admin.email);
  const courses = [
    { code:'CS101', title:'Intro to CS', description:'Basics of CS', capacity:50 },
    { code:'MATH101', title:'Calculus I', description:'Limits and derivatives', capacity:40 },
    { code:'PHY101', title:'Physics I', description:'Mechanics', capacity:35 }
  ];
  await Course.insertMany(courses);
  console.log('seeded courses');
  process.exit(0);
}
run().catch(e=>{console.error(e); process.exit(1);});
