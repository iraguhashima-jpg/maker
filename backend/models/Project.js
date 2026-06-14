const mongoose = require('mongoose');

const ProjectSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  name: { type: String, required: true },
  description: { type: String, required: true },
  industry: { type: String, required: true },
  audience: { type: String, required: true },
  businessModel: { type: String, required: true },
  teamSize: { type: String, required: true },
  status: { type: String, default: 'completed' },
  generatedData: { type: Object, default: null },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Project', ProjectSchema);