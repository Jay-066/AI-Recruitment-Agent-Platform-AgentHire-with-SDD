const mongoose = require('mongoose');

const workflowSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true },
    candidate_id: { type: String, required: true },
    job_id: { type: String, required: true },
    current_state: { type: String, default: 'resume_upload' },
    current_step_index: { type: Number, default: 0 },
    status: { type: String, default: 'running' },
    approval: { type: mongoose.Schema.Types.Mixed, default: {} },
    node_states: { type: mongoose.Schema.Types.Mixed, default: {} },
    resume_path: { type: String, default: '' },
    created_at: { type: Date, default: Date.now },
    updated_at: { type: Date, default: Date.now }
  },
  { versionKey: false }
);

module.exports = mongoose.model('Workflow', workflowSchema);
