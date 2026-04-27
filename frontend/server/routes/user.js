const express = require('express');
const auth = require('../middleware/auth');

const router = express.Router();
router.use(auth);

router.get('/progress', async (req, res) => {
  res.json({ xp: req.user.xp, level: req.user.level, streak: req.user.streak, badges: req.user.badges });
});

router.put('/progress', async (req, res) => {
  const { xp, level, streak, badges } = req.body;
  if (xp != null) req.user.xp = xp;
  if (level != null) req.user.level = level;
  if (streak != null) req.user.streak = streak;
  if (badges) req.user.badges = badges;
  await req.user.save();
  res.json(req.user);
});

module.exports = router;
