const router = require("express").Router();
const Student = require("../models/Student");


// Student Signup
router.post("/signup", async (req, res) => {

  try {

    const student = new Student({
      name: req.body.name,
      email: req.body.email,
      password: req.body.password
    });

    await student.save();

    res.json({ message: "Student registered successfully" });

  } catch (err) {
    res.status(500).json(err);
  }

});


// Student Login
router.post("/login", async (req, res) => {

  const student = await Student.findOne({
    email: req.body.email
  });

  if (!student) {
    return res.json({ message: "User not found" });
  }

  if (student.password !== req.body.password) {
    return res.json({ message: "Invalid password" });
  }

  res.json({
    message: "Login successful",
    student: student
  });

});


// Get all students (Admin)
router.get("/all", async (req, res) => {

  const students = await Student.find();

  res.json(students);

});


// Delete student (Admin)
router.delete("/:id", async (req, res) => {

  await Student.findByIdAndDelete(req.params.id);

  res.json({ message: "Student removed" });

});


module.exports = router;