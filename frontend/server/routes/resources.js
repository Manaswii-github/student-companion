const express = require('express');
const Resource = require('../models/Resource');
const auth = require('../middleware/auth');

const router = express.Router();

router.get('/:subject', async (req, res) => {
  const resources = await Resource.find({ subject: req.params.subject });
  res.json(resources);
});

router.post('/', auth, async (req, res) => {
  const resource = await Resource.create(req.body);
  res.status(201).json(resource);
});

module.exports = router;
