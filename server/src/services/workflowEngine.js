const fs = require("fs/promises");
const pdfParse = require("pdf-parse");
const path = require("path");
const { getHiringSpec, getRetryPolicy, getWorkflowSpec } = require("./specService");
const {
  findCandidateById,
  findJobById,
  findWorkflowById,
  updateCandidate,
  updateWorkflow,
  appendWorkflowLog,
  addDocument
} = require("./stateStore");
const { parseResumeAgent } = require("../agents/resumeParser");
const { embeddingAgent } = require("../agents/embedding");
const { matchingAgent } = require("../agents/matching");
const { shortlistingAgent } = require("../agents/shortlisting");
const { interviewAgent } = require("../agents/interview");
const { emailAgent } = require("../agents/email");

const agentMap = {
  resume_parser: parseResumeAgent,
  embedding_agent: embeddingAgent,
  matching_agent: matchingAgent,
  shortlisting_agent: shortlistingAgent,
  interview_agent: interviewAgent,
  email_agent: emailAgent
};

async function readResumeText(filePath) {
  const buffer = await fs.readFile(filePath);
  try {
    const parsed = await pdfParse(buffer);
    if (parsed.text && parsed.text.trim()) {
      return parsed.text;
    }
  } catch (_error) {
    // fall through to a raw text fallback
  }
  return buffer.toString("utf8");
}

async function runStep(stepName, context) {
  const retryPolicy = getRetryPolicy();
  const handler = agentMap[stepName];

  if (!handler) {
    return context;
  }

  let lastError = null;
  for (let attempt = 1; attempt <= retryPolicy.max_retries; attempt += 1) {
    try {
      const output = await handler(context);
      await appendWorkflowLog({
        workflow_id: context.workflow.id,
        agent_name: stepName,
        input: JSON.stringify(context.snapshot || {}),
        output: JSON.stringify(output),
        status: "success",
        error: ""
      });
      return { ...context, ...output };
    } catch (error) {
      lastError = error;
      await appendWorkflowLog({
        workflow_id: context.workflow.id,
        agent_name: stepName,
        input: JSON.stringify(context.snapshot || {}),
        output: "",
        status: "failed",
        error: error.message
      });
      if (attempt < retryPolicy.max_retries) {
        await new Promise((resolve) => setTimeout(resolve, retryPolicy.retry_delay_ms));
      }
    }
  }

  throw lastError;
}

async function continueWorkflow(workflowId) {
  const workflow = await findWorkflowById(workflowId);
  if (!workflow) {
    const error = new Error("Workflow not found");
    error.statusCode = 404;
    throw error;
  }

  const candidate = await findCandidateById(workflow.candidate_id);
  const job = await findJobById(workflow.job_id);
  const hiringSpec = getHiringSpec();
  const workflowSpec = getWorkflowSpec();
  const steps = workflowSpec.workflow;
  let currentContext = {
    workflow,
    candidate,
    job,
    hiringSpec,
    snapshot: {
      workflowId,
      candidateId: candidate?.id,
      jobId: job?.id
    }
  };

  let stepIndex = Number.isInteger(workflow.current_step_index) ? workflow.current_step_index : 0;
  while (stepIndex < steps.length) {
    const stepName = steps[stepIndex];

    if (stepName === "human_approval") {
      await updateWorkflow(workflow.id, {
        current_state: "waiting_approval",
        status: "waiting_approval",
        current_step_index: stepIndex,
        approval: {
          required: true,
          status: "pending"
        },
        node_states: {
          ...(workflow.node_states || {}),
          [stepName]: "waiting_approval"
        }
      });
      return await findWorkflowById(workflow.id);
    }

    currentContext = await runStep(stepName, currentContext);

    if (stepName === "resume_parser") {
      await addDocument({
        source: `candidate:${candidate.id}`,
        text: currentContext.parsed_resume_text || JSON.stringify(currentContext.parsedResume || {})
      });
      await updateCandidate(candidate.id, {
        parsed_resume_json: currentContext.parsedResume,
        status: "parsed"
      });
    }

    if (stepName === "matching_agent") {
      await updateCandidate(candidate.id, {
        match_score: currentContext.matching?.match_score ?? 0
      });
    }

    if (stepName === "shortlisting_agent") {
      await updateCandidate(candidate.id, {
        status: currentContext.shortlisting?.status || "review"
      });
    }

    const nextState = {
      current_state: stepName,
      current_step_index: stepIndex + 1,
      node_states: {
        ...(workflow.node_states || {}),
        [stepName]: "success"
      }
    };

    if (currentContext.shortlisting?.decision === "reject") {
      await updateWorkflow(workflow.id, {
        ...nextState,
        status: "rejected",
        approval: {
          required: false,
          status: "not_required"
        }
      });
      await updateCandidate(candidate.id, { status: "rejected" });
      return await findWorkflowById(workflow.id);
    }

    await updateWorkflow(workflow.id, nextState);
    stepIndex += 1;
  }

  await updateWorkflow(workflow.id, {
    current_state: "completed",
    status: "completed",
    node_states: {
      ...(workflow.node_states || {}),
      completed: "success"
    }
  });
  await updateCandidate(candidate.id, { status: "completed" });
  return await findWorkflowById(workflow.id);
}

async function startWorkflow({ candidateId, jobId, resumePath }) {
  const workflow = await createWorkflowRecord(candidateId, jobId, resumePath);
  await updateCandidate(candidateId, { workflow_id: workflow.id });
  setImmediate(() => {
    continueWorkflow(workflow.id).catch(() => null);
  });
  return workflow;
}

async function createWorkflowRecord(candidateId, jobId, resumePath) {
  const { createWorkflow } = require("./stateStore");
  return createWorkflow({
    candidate_id: candidateId,
    job_id: jobId,
    resume_path: resumePath,
    steps: getWorkflowSpec().workflow,
    current_state: "resume_parser",
    status: "running",
    current_step_index: 0,
    node_states: {
      resume_upload: "success",
      resume_parser: "pending",
      embedding_agent: "pending",
      matching_agent: "pending",
      shortlisting_agent: "pending",
      human_approval: "pending",
      interview_agent: "pending",
      email_agent: "pending"
    }
  });
}

async function approveWorkflow(workflowId, decision) {
  const workflow = await findWorkflowById(workflowId);
  if (!workflow) {
    const error = new Error("Workflow not found");
    error.statusCode = 404;
    throw error;
  }

  if (workflow.status !== "waiting_approval") {
    const error = new Error("Workflow is not waiting for approval");
    error.statusCode = 400;
    throw error;
  }

  const updated = await updateWorkflow(workflowId, {
    status: decision ? "running" : "rejected",
    current_state: decision ? "interview_agent" : "rejected",
    approval: {
      required: true,
      status: decision ? "approved" : "rejected"
    },
    current_step_index: decision ? workflow.current_step_index + 1 : workflow.current_step_index
  });

  if (!decision) {
    await updateCandidate(workflow.candidate_id, { status: "rejected" });
    await appendWorkflowLog({
      workflow_id: workflow.id,
      agent_name: "human_approval",
      input: JSON.stringify({ decision }),
      output: JSON.stringify({ approved: false }),
      status: "success",
      error: ""
    });
    return updated;
  }

  await appendWorkflowLog({
    workflow_id: workflow.id,
    agent_name: "human_approval",
    input: JSON.stringify({ decision }),
    output: JSON.stringify({ approved: true }),
    status: "success",
    error: ""
  });

  setImmediate(() => {
    continueWorkflow(workflowId).catch(() => null);
  });

  return updated;
}

async function retryWorkflow(workflowId) {
  const workflow = await findWorkflowById(workflowId);
  if (!workflow) {
    const error = new Error("Workflow not found");
    error.statusCode = 404;
    throw error;
  }

  await updateWorkflow(workflowId, {
    status: "running"
  });
  return continueWorkflow(workflowId);
}

async function getWorkflowSnapshot(workflowId) {
  const workflow = await findWorkflowById(workflowId);
  if (!workflow) return null;
  const candidate = await findCandidateById(workflow.candidate_id);
  const job = await findJobById(workflow.job_id);
  const logs = require("./stateStore").listWorkflowLogs(workflowId);
  return {
    ...workflow,
    candidate,
    job,
    logs: await logs,
    spec: getWorkflowSpec()
  };
}

module.exports = {
  readResumeText,
  continueWorkflow,
  startWorkflow,
  approveWorkflow,
  retryWorkflow,
  getWorkflowSnapshot
};


