const mongoose = require("../db");

const resultSchema = new mongoose.Schema({

 studentId:String,
 score:Number,
 subjectScores:Object,
 weakSubjects:[String]

});

module.exports = mongoose.model("Result",resultSchema);