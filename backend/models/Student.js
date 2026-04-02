const mongoose = require("../db");

const studentSchema = new mongoose.Schema({

 name:String,
 email:String,
 password:String,

 testsTaken:{
  type:Number,
  default:0
 },

 average:{
  type:Number,
  default:0
 }

});

module.exports = mongoose.model("Student",studentSchema);