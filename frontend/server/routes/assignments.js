const express = require('express');
const Assignment = require('../models/Assignment');
const auth = require('../middleware/auth');

const router = express.Router();
router.use(auth);

router.get('/', async (req, res) => {
  const assignments = await Assignment.find({ user: req.user._id }).sort('dueDate');
  res.json(assignments);
});

router.post('/', async (req, res) => {
  const assignment = await Assignment.create({ user: req.user._id, ...req.body });
  res.status(201).json(assignment);
});

router.put('/:id', async (req, res) => {
  const assignment = await Assignment.findOneAndUpdate(
    { _id: req.params.id, user: req.user._id },
    req.body,
    { new: true }
  );
  if (!assignment) return res.status(404).json({ message: 'Assignment not found' });
  res.json(assignment);
});

router.delete('/:id', async (req, res) => {
  const assignment = await Assignment.findOneAndDelete({ _id: req.params.id, user: req.user._id });
  if (!assignment) return res.status(404).json({ message: 'Assignment not found' });
  res.json({ message: 'Assignment deleted' });
});

module.exports = router;
