const mongoose = require('mongoose');

const jobSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true },
    title: { type: String, required: true },
    description: { type: String, required: true },
    required_skills: [{ type: String }],
    preferred_skills: [{ type: String }],
    min_experience: { type: Number, default: 0 },
    workflow_spec_id: { type: String, default: 'default-hiring-workflow' },
    created_at: { type: Date, default: Date.now },
    updated_at: { type: Date, default: Date.now }
  },
  { versionKey: false }
);

module.exports = mongoose.model('Job', jobSchema);
