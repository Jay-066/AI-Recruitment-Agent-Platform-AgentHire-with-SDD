const path = require("path");
const multer = require("multer");
const { createCandidate, listCandidates, findCandidateById, updateCandidate } = require("../services/stateStore");
const { startWorkflow, getWorkflowSnapshot } = require("../services/workflowEngine");

const upload = multer({
  dest: path.join(process.cwd(), "uploads", "resumes"),
  fileFilter: (_req, file, cb) => {
    const allowed = [
      "application/pdf",
      "text/plain",
      "application/msword",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
    ];
    if (!allowed.includes(file.mimetype)) {
      return cb(new Error("Invalid resume format"));
    }
    return cb(null, true);
  },
  limits: { fileSize: 10 * 1024 * 1024 }
});

async function uploadCandidateController(req, res, next) {
  try {
    const { name, email, phone, jobId } = req.body;
    if (!req.file) {
      const error = new Error("Resume file is required");
      error.statusCode = 400;
      throw error;
    }

    const candidate = await createCandidate({
      name,
      email,
      phone: phone || "",
      job_id: jobId,
      resume_url: `/uploads/resumes/${req.file.filename}`,
      status: "uploaded",
      parsed_resume_json: null,
      match_score: 0
    });

    const workflow = await startWorkflow({
      candidateId: candidate.id,
      jobId,
      resumePath: req.file.path
    });

    res.status(201).json({
      success: true,
      data: {
        candidate,
        workflow
      }
    });
  } catch (error) {
    next(error);
  }
}

async function listCandidatesController(_req, res, next) {
  try {
    const candidates = await listCandidates();
    res.status(200).json({ success: true, data: { candidates } });
  } catch (error) {
    next(error);
  }
}

async function getCandidateController(req, res, next) {
  try {
    const candidate = await findCandidateById(req.params.id);
    if (!candidate) {
      const error = new Error("Candidate not found");
      error.statusCode = 404;
      throw error;
    }

    const workflow = await getWorkflowSnapshot(candidate.workflow_id || candidate.workflowId || "");
    res.status(200).json({ success: true, data: { candidate, workflow } });
  } catch (error) {
    next(error);
  }
}

async function patchCandidateController(req, res, next) {
  try {
    const candidate = await updateCandidate(req.params.id, req.body);
    if (!candidate) {
      const error = new Error("Candidate not found");
      error.statusCode = 404;
      throw error;
    }
    res.status(200).json({ success: true, data: { candidate } });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  upload,
  uploadCandidateController,
  listCandidatesController,
  getCandidateController,
  patchCandidateController
};
