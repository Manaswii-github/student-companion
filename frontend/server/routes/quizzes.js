const express = require('express');
const Quiz = require('../models/Quiz');
const QuizAttempt = require('../models/QuizAttempt');
const auth = require('../middleware/auth');

const router = express.Router();

// Get quizzes by subject
router.get('/:subject', auth, async (req, res) => {
  try {
    const quizzes = await Quiz.find({ subject: req.params.subject }).limit(5);
    res.json(quizzes);
  } catch (error) {
    console.error("FETCH QUIZ ERROR:", error);
    res.status(500).json({ message: "Failed to fetch quizzes" });
  }
});

// Submit quiz
router.post('/:id/submit', auth, async (req, res) => {
  try {
    const quiz = await Quiz.findById(req.params.id);
    if (!quiz) return res.status(404).json({ message: 'Quiz not found' });

    const answers = req.body.answers || [];

    // 🔥 FINAL FIX: index-based scoring
    const correctCount = quiz.questions.reduce((count, question, index) => {
  const userAnswer = answers[index];

  let isCorrect = false;

  if (userAnswer !== undefined) {
    if (typeof userAnswer === "number") {
      const selectedOption = question.options[userAnswer];
      isCorrect = selectedOption === question.answer;
    } else if (typeof userAnswer === "string") {
      isCorrect = userAnswer === question.answer;
    } else if (typeof userAnswer === "object") {
      if (typeof userAnswer.answer === "number") {
        const selectedOption = question.options[userAnswer.answer];
        isCorrect = selectedOption === question.answer;
      } else {
        isCorrect = userAnswer.answer === question.answer;
      }
    }
  }

  return count + (isCorrect ? 1 : 0);
}, 0);

    const total = quiz.questions.length;

    const score = total > 0
      ? Math.round((correctCount / total) * 100)
      : 0;

    const attempt = await QuizAttempt.create({
      user: req.user._id,
      quiz: quiz._id,
      score,
      answers
    });

    req.user.quizHistory.push({
      subject: quiz.subject,
      score,
      takenAt: new Date()
    });

    await req.user.save();

    res.json({ score, correctCount, total, attempt });

  } catch (error) {
    console.error("QUIZ ERROR:", error);
    res.status(500).json({ message: "Quiz submission failed" });
  }
});

module.exports = router;