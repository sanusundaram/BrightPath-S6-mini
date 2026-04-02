const router = require("express").Router();
const Teacher = require("../models/Teacher");


// Teacher Signup
router.post("/signup", async (req, res) => {

  const teacher = new Teacher({
    name: req.body.name,
    email: req.body.email,
    password: req.body.password
  });

  await teacher.save();

  res.json({ message: "Teacher registered" });

});


// Teacher Login
router.post("/login", async (req, res) => {

  const teacher = await Teacher.findOne({
    email: req.body.email
  });

  if (!teacher) {
    return res.json({ message: "Teacher not found" });
  }

  if (teacher.password !== req.body.password) {
    return res.json({ message: "Invalid password" });
  }

  res.json({
    message: "Login successful",
    teacher: teacher
  });

});


// Get all teachers (Admin)
router.get("/all", async (req, res) => {

  const teachers = await Teacher.find();

  res.json(teachers);

});


// Delete teacher
router.delete("/:id", async (req, res) => {

  await Teacher.findByIdAndDelete(req.params.id);

  res.json({ message: "Teacher removed" });

});

module.exports = router;