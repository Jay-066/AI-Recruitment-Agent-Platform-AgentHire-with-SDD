const mongoose = require('mongoose');

const jobSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true },
    title: { type: String, required: true },
    description: { type: String, required: true },
    required_skills: [{ type: String }],
    preferred_skills: [{ type: String }],
    min_experience: { type: Number, default: 0 },
    location: { type: String },
    work_mode: { type: String, enum: ['On-site', 'Hybrid', 'Remote'] },
    employment_type: { type: String, enum: ['Full-time', 'Part-time', 'Contract', 'Internship'] },
    compensation: { type: String },
    responsibilities: [{ type: String }],
    benefits: [{ type: String }],
    posted_on: [{ type: String }],
    workflow_spec_id: { type: String, default: 'default-hiring-workflow' },
    created_at: { type: Date, default: Date.now },
    updated_at: { type: Date, default: Date.now }
  },
  { versionKey: false }
);

module.exports = mongoose.model('Job', jobSchema);
