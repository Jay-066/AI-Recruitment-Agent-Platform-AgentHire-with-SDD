const fs = require("fs/promises");
const path = require("path");
const bcrypt = require("bcryptjs");
const crypto = require("crypto");

const stateFile = path.join(process.cwd(), "logs", "state.json");

const initialState = {
  users: [],
  jobs: [],
  candidates: [],
  workflows: [],
  workflowLogs: [],
  documents: []
};

let memoryState = null;

async function ensureStoreDir() {
  await fs.mkdir(path.dirname(stateFile), { recursive: true });
}

async function readState() {
  if (memoryState) {
    return memoryState;
  }

  await ensureStoreDir();

  try {
    const raw = await fs.readFile(stateFile, "utf8");
    memoryState = { ...initialState, ...JSON.parse(raw) };
  } catch (_error) {
    memoryState = { ...initialState };
  }

  return memoryState;
}

async function persistState(state) {
  memoryState = state;
  await ensureStoreDir();
  await fs.writeFile(stateFile, JSON.stringify(state, null, 2), "utf8");
  return state;
}

async function updateState(mutator) {
  const state = await readState();
  const next = await mutator({ ...state });
  return persistState(next || state);
}

function createId(prefix) {
  return `${prefix}_${crypto.randomUUID().slice(0, 8)}`;
}

async function seedDefaults() {
  const state = await readState();
  if (!state.users.length) {
    const password = await bcrypt.hash("Recruiter123!", 10);
    state.users.push({
      id: createId("usr"),
      name: "Demo Recruiter",
      email: "recruiter@demo.com",
      password,
      role: "recruiter",
      created_at: new Date().toISOString()
    });
    await persistState(state);
  }
}

async function listUsers() {
  const state = await readState();
  return state.users;
}

async function findUserByEmail(email) {
  const users = await listUsers();
  return users.find((user) => user.email.toLowerCase() === String(email).toLowerCase()) || null;
}

async function findUserById(id) {
  const users = await listUsers();
  return users.find((user) => user.id === id) || null;
}

async function createUser(input) {
  return updateState(async (state) => {
    const user = {
      id: createId("usr"),
      created_at: new Date().toISOString(),
      ...input
    };
    state.users.push(user);
    return state;
  }).then((state) => state.users[state.users.length - 1]);
}

async function listJobs() {
  const state = await readState();
  return state.jobs;
}

async function findJobById(id) {
  const jobs = await listJobs();
  return jobs.find((job) => job.id === id) || null;
}

async function createJob(input) {
  return updateState(async (state) => {
    const job = {
      id: createId("job"),
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
      ...input
    };
    state.jobs.push(job);
    return state;
  }).then((state) => state.jobs[state.jobs.length - 1]);
}

async function updateJob(id, patch) {
  return updateState(async (state) => {
    const index = state.jobs.findIndex((job) => job.id === id);
    if (index === -1) return state;
    state.jobs[index] = {
      ...state.jobs[index],
      ...patch,
      updated_at: new Date().toISOString()
    };
    return state;
  }).then(async () => findJobById(id));
}

async function listCandidates() {
  const state = await readState();
  return state.candidates;
}

async function findCandidateById(id) {
  const candidates = await listCandidates();
  return candidates.find((candidate) => candidate.id === id) || null;
}

async function createCandidate(input) {
  return updateState(async (state) => {
    const candidate = {
      id: createId("cnd"),
      created_at: new Date().toISOString(),
      ...input
    };
    state.candidates.push(candidate);
    return state;
  }).then((state) => state.candidates[state.candidates.length - 1]);
}

async function updateCandidate(id, patch) {
  return updateState(async (state) => {
    const index = state.candidates.findIndex((candidate) => candidate.id === id);
    if (index === -1) return state;
    state.candidates[index] = {
      ...state.candidates[index],
      ...patch
    };
    return state;
  }).then(async () => findCandidateById(id));
}

async function listWorkflows() {
  const state = await readState();
  return state.workflows;
}

async function findWorkflowById(id) {
  const workflows = await listWorkflows();
  return workflows.find((workflow) => workflow.id === id) || null;
}

async function createWorkflow(input) {
  return updateState(async (state) => {
    const workflow = {
      id: createId("wf"),
      current_state: "resume_upload",
      status: "running",
      current_step_index: 0,
      steps: [],
      approval: {
        required: false,
        status: "pending"
      },
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
      ...input
    };
    state.workflows.push(workflow);
    return state;
  }).then((state) => state.workflows[state.workflows.length - 1]);
}

async function updateWorkflow(id, patch) {
  return updateState(async (state) => {
    const index = state.workflows.findIndex((workflow) => workflow.id === id);
    if (index === -1) return state;
    state.workflows[index] = {
      ...state.workflows[index],
      ...patch,
      updated_at: new Date().toISOString()
    };
    return state;
  }).then(async () => findWorkflowById(id));
}

async function appendWorkflowLog(log) {
  return updateState(async (state) => {
    state.workflowLogs.push({
      id: createId("log"),
      created_at: new Date().toISOString(),
      ...log
    });
    return state;
  });
}

async function listWorkflowLogs(workflowId) {
  const state = await readState();
  return state.workflowLogs.filter((log) => log.workflow_id === workflowId);
}

async function addDocument(document) {
  return updateState(async (state) => {
    state.documents.push({
      id: createId("doc"),
      created_at: new Date().toISOString(),
      ...document
    });
    return state;
  });
}

async function listDocuments() {
  const state = await readState();
  return state.documents;
}

module.exports = {
  seedDefaults,
  readState,
  updateState,
  listUsers,
  findUserByEmail,
  findUserById,
  createUser,
  listJobs,
  findJobById,
  createJob,
  updateJob,
  listCandidates,
  findCandidateById,
  createCandidate,
  updateCandidate,
  listWorkflows,
  findWorkflowById,
  createWorkflow,
  updateWorkflow,
  appendWorkflowLog,
  listWorkflowLogs,
  addDocument,
  listDocuments
};


