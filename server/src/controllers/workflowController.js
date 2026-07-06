const { startWorkflow, approveWorkflow, retryWorkflow, getWorkflowSnapshot } = require('../services/workflowEngine');
const { listWorkflows } = require('../services/stateStore');

async function startWorkflowController(req, res, next) {
  try {
    const workflow = await startWorkflow(req.body);
    res.status(201).json({ success: true, data: { workflow } });
  } catch (error) {
    next(error);
  }
}

async function approveWorkflowController(req, res, next) {
  try {
    const workflow = await approveWorkflow(req.body.workflowId, req.body.decision !== false);
    res.status(200).json({ success: true, data: { workflow } });
  } catch (error) {
    next(error);
  }
}

async function retryWorkflowController(req, res, next) {
  try {
    const workflow = await retryWorkflow(req.body.workflowId);
    res.status(200).json({ success: true, data: { workflow } });
  } catch (error) {
    next(error);
  }
}

async function getWorkflowController(req, res, next) {
  try {
    const workflow = await getWorkflowSnapshot(req.params.id);
    if (!workflow) {
      const error = new Error('Workflow not found');
      error.statusCode = 404;
      throw error;
    }
    res.status(200).json({ success: true, data: { workflow } });
  } catch (error) {
    next(error);
  }
}

async function listWorkflowsController(_req, res, next) {
  try {
    const workflows = await listWorkflows();
    res.status(200).json({ success: true, data: { workflows } });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  startWorkflowController,
  approveWorkflowController,
  retryWorkflowController,
  getWorkflowController,
  listWorkflowsController
};
