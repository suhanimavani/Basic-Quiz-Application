const Question = require("../models/Question");

// GET QUESTIONS
exports.getQuestions = async (req, res) => {
  try {
    const questions = await Question.find({ subject: req.params.subject });
    res.json(questions);
  } catch (err) {
    res.status(500).json({ message: "Error fetching questions" });
  }
};

// ADD QUESTION
exports.addQuestion = async (req, res) => {
  try {
    const newQ = new Question(req.body);
    await newQ.save();
    res.json({ msg: "Question Added" });
  } catch (err) {
    res.status(500).json({ message: "Error adding question" });
  }
};

// DELETE QUESTION
exports.deleteQuestion = async (req, res) => {
  try {
    await Question.findByIdAndDelete(req.params.id);
    res.json({ msg: "Question Deleted" });
  } catch (err) {
    res.status(500).json({ message: "Error deleting question" });
  }
};

// UPDATE QUESTION ✅
exports.updateQuestion = async (req, res) => {
  try {
    const { question, options, answer, subject } = req.body;

    const updated = await Question.findByIdAndUpdate(
      req.params.id,
      { question, options, answer, subject },
      { new: true }
    );

    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: "Update failed" });
  }
};