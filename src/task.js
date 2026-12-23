const mongoose = require('mongoose');

module.exports = mongoose.model('Task', new mongoose.Schema(
  { title: { type: String, required: true, trim: true }, done: { type: Boolean, default: false } },
  { timestamps: true }
));
