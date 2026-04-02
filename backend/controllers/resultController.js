const Result = require("../models/Result");

exports.submitTest = async (req, res) => {

  const { studentId, score, subjectScores } = req.body;

  const weakSubjects = [];

  Object.keys(subjectScores).forEach(sub => {
    if (subjectScores[sub] < 50) {
      weakSubjects.push(sub);
    }
  });

  const result = await Result.create({
    studentId,
    score,
    subjectScores,
    weakSubjects
  });

  res.json(result);

};