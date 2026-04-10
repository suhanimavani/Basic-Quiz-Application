const express = require("express");
const router = express.Router();
const {
  getQuestions,
  addQuestion,
  deleteQuestion,
  updateQuestion
} = require("../controllers/quizController");
// GET questions by subject
router.get("/:subject", getQuestions);
// ADD question
router.post("/add", addQuestion);
// DELETE question
router.delete("/delete/:id", deleteQuestion);
// UPDATE question
router.put("/update/:id", updateQuestion);
module.exports = router;