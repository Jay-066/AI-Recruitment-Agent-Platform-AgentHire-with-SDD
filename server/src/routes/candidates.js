const express = require("express");
const { requireAuth } = require("../middleware/auth");
const { validate } = require("../validators/common");
const { candidateStartSchema } = require("../validators/candidates");
const {
  upload,
  uploadCandidateController,
  listCandidatesController,
  getCandidateController,
  patchCandidateController
} = require("../controllers/candidateController");

const candidateRoutes = express.Router();

candidateRoutes.post("/upload", upload.single("resume"), validate(candidateStartSchema), uploadCandidateController);
candidateRoutes.get("/", requireAuth(["recruiter"]), listCandidatesController);
candidateRoutes.get("/:id", requireAuth(["recruiter"]), getCandidateController);
candidateRoutes.patch("/:id", requireAuth(["recruiter"]), patchCandidateController);

module.exports = { candidateRoutes };
