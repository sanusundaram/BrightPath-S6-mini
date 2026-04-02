const router = require("express").Router();

const Student = require("../models/Student");
const Teacher = require("../models/Teacher");
const Question = require("../models/Question");
const Result = require("../models/Result");

const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");


// ======================
// STUDENT SIGNUP
// ======================

router.post("/students/signup",async(req,res)=>{

 const {name,email,password} = req.body;

 const hashed = await bcrypt.hash(password,10);

 const student = new Student({
  name,
  email,
  password:hashed
 });

 await student.save();

 res.json({message:"Student registered"});

});


// ======================
// STUDENT LOGIN
// ======================

router.post("/students/login",async(req,res)=>{

 const {email,password} = req.body;

 const student = await Student.findOne({email});

 if(!student){
  return res.status(400).json({message:"User not found"});
 }

 const match = await bcrypt.compare(password,student.password);

 if(!match){
  return res.status(400).json({message:"Invalid password"});
 }

 const token = jwt.sign(
  {id:student._id},
  "SECRETKEY"
 );

 res.json({
  message:"Login successful",
  token,
  student
 });

});


// ======================
// GET ALL STUDENTS
// ======================

router.get("/students/all",async(req,res)=>{

 const students = await Student.find();

 res.json(students);

});


// ======================
// DELETE STUDENT
// ======================

router.delete("/students/:id",async(req,res)=>{

 await Student.findByIdAndDelete(req.params.id);

 res.json({message:"Student removed"});

});


// ======================
// TEACHER SIGNUP
// ======================

router.post("/teachers/signup",async(req,res)=>{

 const teacher = new Teacher(req.body);

 await teacher.save();

 res.json({message:"Teacher registered"});

});


// ======================
// TEACHER LOGIN
// ======================

router.post("/teachers/login",async(req,res)=>{

 const teacher = await Teacher.findOne({
  email:req.body.email
 });

 if(!teacher){
  return res.json({message:"Teacher not found"});
 }

 if(teacher.password !== req.body.password){
  return res.json({message:"Invalid password"});
 }

 res.json({
  message:"Login successful",
  teacher
 });

});


// ======================
// GET ALL TEACHERS
// ======================

router.get("/teachers/all",async(req,res)=>{

 const teachers = await Teacher.find();

 res.json(teachers);

});


// ======================
// DELETE TEACHER
// ======================

router.delete("/teachers/:id",async(req,res)=>{

 await Teacher.findByIdAndDelete(req.params.id);

 res.json({message:"Teacher removed"});

});


// ======================
// ADD QUESTION
// ======================

router.post("/questions/add",async(req,res)=>{

 const question = new Question(req.body);

 await question.save();

 res.json(question);

});


// ======================
// GET QUESTIONS
// ======================

router.get("/questions/all",async(req,res)=>{

 const questions = await Question.find();

 res.json(questions);

});


// ======================
// DELETE QUESTION
// ======================

router.delete("/questions/:id",async(req,res)=>{

 await Question.findByIdAndDelete(req.params.id);

 res.json({message:"Question deleted"});

});


// ======================
// TEST SUBMISSION
// ======================

router.post("/results/submit",async(req,res)=>{

 const result = new Result(req.body);

 await result.save();

 res.json(result);

});


// ======================
// ADMIN STATS
// ======================

router.get("/admin/stats",async(req,res)=>{

 const students = await Student.countDocuments();
 const teachers = await Teacher.countDocuments();
 const questions = await Question.countDocuments();

 res.json({
  students,
  teachers,
  questions
 });

});

module.exports = router;