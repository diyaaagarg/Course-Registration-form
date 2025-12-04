const mongoose = require('mongoose');

const courseSchema = new mongoose.Schema({
  code: {type:String, required:true, unique:true},
  title: {type:String, required:true},
  description: {type:String},
  capacity: {type:Number, default:30},
  seatsTaken: {type:Number, default:0}
}, { timestamps:true });

module.exports = mongoose.model('Course', courseSchema);
