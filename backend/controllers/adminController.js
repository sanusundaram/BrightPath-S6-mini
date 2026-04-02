const Student = require("../models/Student");
const Teacher = require("../models/Teacher");
const Question = require("../models/Question");

exports.dashboardStats = async (req, res) => {

  const students = await Student.countDocuments();
  const teachers = await Teacher.countDocuments();
  const questions = await Question.countDocuments();

  res.json({
    students,
    teachers,
    questions
  });

};