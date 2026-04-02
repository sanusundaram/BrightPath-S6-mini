const mongoose = require("../db");

const QuestionSchema = new mongoose.Schema({

  subject:String,
  question:String,

  optionA:String,
  optionB:String,
  optionC:String,
  optionD:String,

  correct:String

});

module.exports = mongoose.model("Question",QuestionSchema);