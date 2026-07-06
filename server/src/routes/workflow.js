const express = require('express');
const { requireAuth } = require('../middleware/auth');
const { validate } = require('../validators/common');
const {
  workflowStartSchema,
  workflowActionSchema,
  workflowRetrySchema
} = require('../validators/workflow');
const {
  startWorkflowController,
  approveWorkflowController,
  retryWorkflowController,
  getWorkflowController,
  listWorkflowsController
} = require('../controllers/workflowController');

const workflowRoutes = express.Router();

workflowRoutes.get('/', requireAuth(['recruiter']), listWorkflowsController);
workflowRoutes.post('/start', requireAuth(['recruiter']), validate(workflowStartSchema), startWorkflowController);
workflowRoutes.post('/approve', requireAuth(['recruiter']), validate(workflowActionSchema), approveWorkflowController);
workflowRoutes.post('/retry', requireAuth(['recruiter']), validate(workflowRetrySchema), retryWorkflowController);
workflowRoutes.get('/:id', requireAuth(['recruiter']), getWorkflowController);

module.exports = { workflowRoutes };
