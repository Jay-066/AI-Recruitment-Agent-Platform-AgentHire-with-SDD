const express = require("express");
const { requireAuth } = require("../middleware/auth");
const { validate } = require("../validators/common");
const { jobSchema, jobUpdateSchema } = require("../validators/jobs");
const {
  createJobController,
  listJobsController,
  getJobController,
  updateJobController
} = require("../controllers/jobController");

const jobRoutes = express.Router();

jobRoutes.get("/", listJobsController);
jobRoutes.post("/", requireAuth(["recruiter"]), validate(jobSchema), createJobController);
jobRoutes.get("/:id", getJobController);
jobRoutes.put("/:id", requireAuth(["recruiter"]), validate(jobUpdateSchema), updateJobController);

module.exports = { jobRoutes };
