const mongoose = require('mongoose');

const workflowLogSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true },
    workflow_id: { type: String, required: true },
    agent_name: { type: String, required: true },
    input: { type: String, default: '' },
    output: { type: String, default: '' },
    status: { type: String, default: 'success' },
    error: { type: String, default: '' },
    created_at: { type: Date, default: Date.now }
  },
  { versionKey: false }
);

module.exports = mongoose.model('WorkflowLog', workflowLogSchema);
