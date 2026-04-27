const express = require('express');
const auth = require('../middleware/auth');
const Task = require('../models/Task');
const Assignment = require('../models/Assignment');
const QuizAttempt = require('../models/QuizAttempt');

const router = express.Router();
router.use(auth);

router.get('/weekly', async (req, res) => {
  const tasks = await Task.find({ user: req.user._id });
  const assignments = await Assignment.find({ user: req.user._id });
  const quizAttempts = await QuizAttempt.find({ user: req.user._id }).sort('-takenAt').limit(10);

  const completedTasks = tasks.filter((task) => task.completed).length;
  const upcomingDeadlines = assignments.filter((assignment) => !assignment.completed).length;
  const quizScores = quizAttempts.map((attempt) => ({ score: attempt.score, date: attempt.takenAt }));

  res.json({ completedTasks, upcomingDeadlines, quizScores, weeklyHours: 5 + completedTasks * 0.5 });
});

module.exports = router;
