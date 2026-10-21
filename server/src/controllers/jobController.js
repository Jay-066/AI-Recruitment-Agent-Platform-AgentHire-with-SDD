const { createJob, listJobs, findJobById, updateJob } = require("../services/stateStore");

async function createJobController(req, res, next) {
  try {
    // Use the validated body so unknown fields are stripped and defaults applied.
    const job = await createJob({
      ...req.validated.body,
      workflow_spec_id: "default-hiring-workflow"
    });
    res.status(201).json({ success: true, data: { job } });
  } catch (error) {
    next(error);
  }
}

async function listJobsController(_req, res, next) {
  try {
    const jobs = await listJobs();
    res.status(200).json({ success: true, data: { jobs } });
  } catch (error) {
    next(error);
  }
}

async function getJobController(req, res, next) {
  try {
    const job = await findJobById(req.params.id);
    if (!job) {
      const error = new Error("Job not found");
      error.statusCode = 404;
      throw error;
    }
    res.status(200).json({ success: true, data: { job } });
  } catch (error) {
    next(error);
  }
}

async function updateJobController(req, res, next) {
  try {
    const job = await updateJob(req.params.id, req.validated.body);
    if (!job) {
      const error = new Error("Job not found");
      error.statusCode = 404;
      throw error;
    }
    res.status(200).json({ success: true, data: { job } });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  createJobController,
  listJobsController,
  getJobController,
  updateJobController
};
