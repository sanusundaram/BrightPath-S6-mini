const router = require("express").Router();
const Question = require("../models/Question");

router.post("/add",async(req,res)=>{

  const question = new Question(req.body);
  await question.save();

  res.json({message:"Question added"});
});

router.get("/all",async(req,res)=>{

  const questions = await Question.find();
  res.json(questions);

});

router.delete("/:id",async(req,res)=>{

  await Question.findByIdAndDelete(req.params.id);
  res.json({message:"Deleted"});

});

module.exports = router;