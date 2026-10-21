/*
 * Seeds demo data through the public API so every record comes from the real agent pipeline:
 * jobs are created, resumes are uploaded, the agents parse and score them, and some workflows
 * are approved or rejected at the human approval gate.
 *
 * Usage (with the server running):
 *   npm run seed:demo
 *   API_URL=http://localhost:5001 npm run seed:demo
 *
 * The server also calls seedDemo() on startup when SEED_DEMO_DATA=true (used on Render, whose
 * free tier wipes the file-backed store on every restart).
 *
 * Safe to re-run: jobs are matched by title and candidates by email, so nothing is duplicated.
 */

let apiUrl = process.env.API_URL || `http://localhost:${process.env.PORT || 5000}`;
const EMAIL = process.env.DEMO_EMAIL || "recruiter@demo.com";
const PASSWORD = process.env.DEMO_PASSWORD || "Recruiter123!";

const jobs = [
  {
    title: "Frontend Developer",
    description: "Build fast, accessible interfaces for the recruiter dashboard and candidate portal with modern frontend tooling.",
    required_skills: ["React", "JavaScript", "CSS"],
    preferred_skills: ["Next.js", "Tailwind CSS"],
    min_experience: 2,
    location: "Bengaluru, India",
    work_mode: "Hybrid",
    employment_type: "Full-time",
    compensation: "₹14–22 LPA",
    responsibilities: [
      "Build and ship recruiter-facing features, from design handoff to production",
      "Turn Figma designs into accessible, responsive components",
      "Improve page performance and Core Web Vitals across the candidate portal",
      "Write tests and review pull requests with the frontend team"
    ],
    benefits: [
      "Hybrid work with 3 days a week in the Bengaluru office",
      "Health insurance for you and your family",
      "Annual learning budget of ₹50,000",
      "Flexible hours and 24 days of paid leave"
    ],
    posted_on: ["LinkedIn", "Naukri", "Wellfound"]
  },
  {
    title: "Full-Stack Engineer",
    description: "Own features end to end, from API design and data models to the screens recruiters use every day.",
    required_skills: ["Node.js", "Express", "MongoDB", "JavaScript"],
    preferred_skills: ["React", "TypeScript"],
    min_experience: 3,
    location: "Pune, India",
    work_mode: "Hybrid",
    employment_type: "Full-time",
    compensation: "₹20–30 LPA",
    responsibilities: [
      "Design and build APIs and data models for new hiring workflows",
      "Own features end to end, from database schema to the recruiter's screen",
      "Keep services reliable with monitoring, alerts, and a shared on-call rotation",
      "Mentor junior engineers through code review and pairing"
    ],
    benefits: [
      "Health insurance for you and your family",
      "Employee stock options",
      "Home office setup allowance",
      "Annual learning budget"
    ],
    posted_on: ["LinkedIn", "Indeed", "Employee referrals"]
  },
  {
    title: "UI Engineer",
    description: "Turn product designs into polished, responsive components and help maintain the shared design system.",
    required_skills: ["HTML", "CSS", "JavaScript"],
    preferred_skills: ["Tailwind CSS", "React"],
    min_experience: 1,
    location: "Remote (India)",
    work_mode: "Remote",
    employment_type: "Full-time",
    compensation: "₹10–16 LPA",
    responsibilities: [
      "Build and maintain components in the shared design system",
      "Refine interactions, motion, and accessibility with the design team",
      "Audit pages for accessibility issues and fix them",
      "Document components and usage guidelines for other teams"
    ],
    benefits: [
      "Fully remote within India",
      "Health insurance for you and your family",
      "Co-working space allowance",
      "Annual learning budget"
    ],
    posted_on: ["LinkedIn", "Wellfound"]
  },
  {
    title: "Senior React Developer",
    description: "Lead the architecture of our web applications, mentor engineers, and set the bar for code quality.",
    required_skills: ["React", "TypeScript", "Next.js"],
    preferred_skills: ["Node.js"],
    min_experience: 5,
    location: "Hyderabad, India",
    work_mode: "On-site",
    employment_type: "Full-time",
    compensation: "₹32–45 LPA",
    responsibilities: [
      "Lead the architecture of the web applications recruiters and candidates use",
      "Set standards for code quality, testing, and performance",
      "Mentor a team of 4–6 engineers and run technical design reviews",
      "Plan quarterly roadmaps with product and design"
    ],
    benefits: [
      "Health insurance that also covers your parents",
      "Employee stock options",
      "Relocation support to Hyderabad",
      "Annual learning and conference budget"
    ],
    posted_on: ["LinkedIn", "Naukri", "Instahyre", "Employee referrals"]
  }
];

// `decision` is applied at the approval gate: "approve", "reject", or "wait" (left for the recruiter).
// Resume text only names the skills listed, because the parser matches skill names anywhere in the text.
const candidates = [
  {
    name: "Ananya Sharma", email: "ananya.sharma@example.com", phone: "+91 98450 11223", job: "Frontend Developer", decision: "approve",
    headline: "Frontend developer", years: 4, skills: ["React", "JavaScript", "CSS", "Next.js", "Tailwind CSS"],
    company: "Brightloop Labs", education: "B.Tech in Computer Science, VIT Vellore",
    highlights: ["Built a component library used by 12 product teams", "Cut page load time by 38% on the main customer app"]
  },
  {
    name: "Rahul Verma", email: "rahul.verma@example.com", phone: "+91 99001 45672", job: "Frontend Developer", decision: "wait",
    headline: "Frontend developer", years: 2, skills: ["React", "JavaScript", "CSS"],
    company: "Pixelcraft Studio", education: "B.E. in Information Technology, Pune University",
    highlights: ["Shipped the onboarding flow for a fintech mobile web app", "Wrote accessibility fixes for 40 screens"]
  },
  {
    name: "Sneha Iyer", email: "sneha.iyer@example.com", phone: "+91 98860 33914", job: "Frontend Developer", decision: "wait",
    headline: "Web designer", years: 1, skills: ["HTML", "CSS"],
    company: "Studio Nine", education: "B.Des in Communication Design, NID Bengaluru",
    highlights: ["Designed and built landing pages for 15 small businesses", "Maintained brand style guides"]
  },
  {
    name: "Arjun Mehta", email: "arjun.mehta@example.com", phone: "+91 97400 56781", job: "Full-Stack Engineer", decision: "approve",
    headline: "Full-stack engineer", years: 6, skills: ["Node.js", "Express", "MongoDB", "JavaScript", "React", "TypeScript"],
    company: "Cartwheel Commerce", education: "M.Tech in Software Engineering, IIIT Hyderabad",
    highlights: ["Designed an order service handling 2 million requests a day", "Led the move to typed APIs across 9 services"]
  },
  {
    name: "Priya Nair", email: "priya.nair@example.com", phone: "+91 90080 21456", job: "Full-Stack Engineer", decision: "reject",
    headline: "Software engineer", years: 3, skills: ["Node.js", "Express", "JavaScript", "React"],
    company: "Tidewater Health", education: "B.Tech in Computer Science, NIT Calicut",
    highlights: ["Built appointment booking APIs for 30 clinics", "Created internal dashboards for the operations team"]
  },
  {
    name: "Vikram Rao", email: "vikram.rao@example.com", phone: "+91 96320 78145", job: "Full-Stack Engineer", decision: "wait",
    headline: "Backend-leaning full-stack engineer", years: 2, skills: ["Node.js", "Express", "MongoDB", "JavaScript", "TypeScript"],
    company: "Ledgerline", education: "B.Tech in Electronics, RV College of Engineering",
    highlights: ["Built reconciliation jobs for 5 banking partners", "Added end-to-end tests to the payments service"]
  },
  {
    name: "Meera Kapoor", email: "meera.kapoor@example.com", phone: "+91 98110 64230", job: "UI Engineer", decision: "approve",
    headline: "UI engineer", years: 3, skills: ["HTML", "CSS", "JavaScript", "Tailwind CSS", "React"],
    company: "Northwind Digital", education: "B.Sc in Computer Science, St. Xavier's College",
    highlights: ["Owned the design system used in 6 products", "Raised the Lighthouse accessibility score to 98"]
  },
  {
    name: "Karan Singh", email: "karan.singh@example.com", phone: "+91 99580 17342", job: "UI Engineer", decision: "wait",
    headline: "Junior web developer", years: 1, skills: ["HTML", "CSS"],
    company: "Freelance", education: "Diploma in Web Design, Arena Animation",
    highlights: ["Built static websites for local restaurants", "Converted mockups into pixel-accurate pages"]
  },
  {
    name: "Divya Menon", email: "divya.menon@example.com", phone: "+91 97390 42618", job: "Senior React Developer", decision: "wait",
    headline: "Senior frontend engineer", years: 7, skills: ["React", "TypeScript", "Next.js", "Node.js"],
    company: "Skyline Travel", education: "B.Tech in Computer Science, IIT Madras",
    highlights: ["Led a team of 5 rebuilding the booking platform", "Introduced server rendering that doubled search traffic"]
  },
  {
    name: "Rohan Das", email: "rohan.das@example.com", phone: "+91 98300 59124", job: "Senior React Developer", decision: "wait",
    headline: "Frontend engineer", years: 5, skills: ["React", "Next.js", "JavaScript"],
    company: "Mosaic Media", education: "B.E. in Computer Science, Jadavpur University",
    highlights: ["Built the article editor used by 200 writers", "Migrated the newsroom site to static generation"]
  }
];

function resumeText(candidate) {
  return [
    `Name: ${candidate.name}`,
    `Email: ${candidate.email}`,
    `Phone: ${candidate.phone}`,
    "",
    "Summary",
    `${candidate.headline} with ${candidate.years} years of experience.`,
    "",
    "Skills",
    candidate.skills.join(", "),
    "",
    "Experience",
    `${candidate.headline}, ${candidate.company}`,
    ...candidate.highlights.map((line) => `- ${line}`),
    "",
    `Education: ${candidate.education}`
  ].join("\n");
}

async function api(path, { token, ...options } = {}) {
  const headers = new Headers(options.headers || {});
  if (token) headers.set("Authorization", `Bearer ${token}`);
  if (options.body && !(options.body instanceof FormData)) headers.set("Content-Type", "application/json");

  const response = await fetch(`${apiUrl}${path}`, { ...options, headers });
  const payload = await response.json().catch(() => ({}));
  if (!response.ok || payload.success === false) {
    throw new Error(`${options.method || "GET"} ${path} failed: ${payload.error || response.status}`);
  }
  return payload.data;
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function waitForWorkflow(id, token, isDone, timeoutMs = 30000) {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    const { workflow } = await api(`/workflow/${id}`, { token });
    if (isDone(workflow)) return workflow;
    await sleep(300);
  }
  throw new Error(`Workflow ${id} did not settle within ${timeoutMs / 1000}s`);
}

async function seedDemo({ apiUrl: baseUrl } = {}) {
  if (baseUrl) apiUrl = baseUrl;

  try {
    await api("/health");
  } catch (_error) {
    throw new Error(`Cannot reach the API at ${apiUrl}. Start the server first, or set API_URL.`);
  }

  const { token } = await api("/auth/login", { method: "POST", body: JSON.stringify({ email: EMAIL, password: PASSWORD }) });

  const existingJobs = (await api("/jobs")).jobs;
  const jobIds = {};
  for (const job of jobs) {
    const existing = existingJobs.find((item) => item.title === job.title);
    if (existing) {
      jobIds[job.title] = existing.id;
      // Jobs seeded before the job-description fields existed get them filled in once.
      if (!existing.responsibilities) {
        const { title, description, required_skills, preferred_skills, min_experience, ...details } = job;
        await api(`/jobs/${existing.id}`, { method: "PUT", token, body: JSON.stringify(details) });
        console.log(`job       updated  ${job.title} (added job description details)`);
      } else {
        console.log(`job       exists   ${job.title}`);
      }
      continue;
    }
    const created = (await api("/jobs", { method: "POST", token, body: JSON.stringify(job) })).job;
    jobIds[job.title] = created.id;
    console.log(`job       created  ${job.title}`);
  }

  const existingEmails = new Set((await api("/candidates", { token })).candidates.map((candidate) => candidate.email));
  const results = [];

  // One candidate at a time: the file-backed store persists after every write, so this keeps
  // concurrent workflows from interleaving writes to the same file.
  for (const candidate of candidates) {
    if (existingEmails.has(candidate.email)) {
      console.log(`candidate exists   ${candidate.name}`);
      continue;
    }

    const form = new FormData();
    form.append("name", candidate.name);
    form.append("email", candidate.email);
    form.append("phone", candidate.phone);
    form.append("jobId", jobIds[candidate.job]);
    form.append("resume", new Blob([resumeText(candidate)], { type: "text/plain" }), `${candidate.email.split("@")[0]}-resume.txt`);

    const { workflow } = await api("/candidates/upload", { method: "POST", body: form });
    let settled = await waitForWorkflow(workflow.id, token, (item) => item.status !== "running");

    if (settled.status === "waiting_approval" && candidate.decision !== "wait") {
      const approve = candidate.decision === "approve";
      await api("/workflow/approve", { method: "POST", token, body: JSON.stringify({ workflowId: workflow.id, decision: approve }) });
      settled = await waitForWorkflow(workflow.id, token, (item) => item.status === (approve ? "completed" : "rejected"));
    }

    results.push({ name: candidate.name, job: candidate.job, score: settled.candidate?.match_score, workflow: settled.status });
    console.log(`candidate created  ${candidate.name} -> ${settled.status}`);
  }

  if (results.length) {
    console.log("");
    console.table(results);
  }
  console.log(`Done. Open the dashboard and log in as ${EMAIL}.`);
}

module.exports = { seedDemo };

if (require.main === module) {
  seedDemo().catch((error) => {
    console.error(error.message);
    process.exit(1);
  });
}
