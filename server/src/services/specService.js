const fs = require("fs");
const path = require("path");

function readJson(relativePath, fallback) {
  try {
    const absolute = path.join(process.cwd(), "..", "specs", relativePath);
    const raw = fs.readFileSync(absolute, "utf8");
    return JSON.parse(raw);
  } catch (_error) {
    return fallback;
  }
}

function getHiringSpec() {
  return readJson("hiring/frontend-developer.json", {
    role: "Frontend Developer",
    required_skills: ["React", "JavaScript", "CSS"],
    preferred_skills: ["Next.js", "Tailwind CSS"],
    minimum_score: 75,
    interview_rounds: 2
  });
}

function getWorkflowSpec() {
  return readJson("workflow/default-hiring-workflow.json", {
    workflow: [
      "resume_parser",
      "embedding_agent",
      "matching_agent",
      "shortlisting_agent",
      "human_approval",
      "interview_agent",
      "email_agent"
    ]
  });
}

function getRetryPolicy() {
  return readJson("system/retry-policy.json", {
    max_retries: 3,
    retry_delay_ms: 5000
  });
}

module.exports = {
  getHiringSpec,
  getWorkflowSpec,
  getRetryPolicy
};
