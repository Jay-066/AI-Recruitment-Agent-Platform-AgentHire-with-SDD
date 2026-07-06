const mongoose = require('mongoose');

const candidateSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, default: '' },
    job_id: { type: String, default: '' },
    workflow_id: { type: String, default: '' },
    resume_url: { type: String, default: '' },
    parsed_resume_json: { type: mongoose.Schema.Types.Mixed, default: null },
    match_score: { type: Number, default: 0 },
    status: { type: String, default: 'uploaded' },
    created_at: { type: Date, default: Date.now }
  },
  { versionKey: false }
);

module.exports = mongoose.model('Candidate', candidateSchema);
