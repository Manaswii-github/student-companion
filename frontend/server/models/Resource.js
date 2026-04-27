const mongoose = require('mongoose');

const resourceSchema = new mongoose.Schema({
  subject: { type: String, required: true },
  title: { type: String, required: true },
  url: { type: String, required: true },
  description: String,
  tags: [String],
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Resource', resourceSchema);
