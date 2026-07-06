const fs = require('fs/promises');
const request = require('supertest');

const { app } = require('../src/app');
const store = require('../src/services/stateStore');

async function createResumeFile() {
  const filePath = 'C:/Users/MSI/Documents/Jayanth/NxtWave/AgenticHireAI/server/uploads/resumes/jest-smoke.txt';
  await fs.mkdir('C:/Users/MSI/Documents/Jayanth/NxtWave/AgenticHireAI/server/uploads/resumes', { recursive: true });
  await fs.writeFile(
    filePath,
    'Name: Jest Candidate\nEmail: jest@example.com\nPhone: 1112223333\nExperience: 4 years\nEducation: B.Tech\nSkills: React, JavaScript, CSS, Next.js, Tailwind CSS',
    'utf8'
  );
  return filePath;
}

describe('recruitment smoke flows', () => {
  beforeAll(async () => {
    await store.seedDefaults();
  });

  it('authenticates recruiter and starts a workflow that pauses for approval', async () => {
    const login = await request(app)
      .post('/auth/login')
      .send({ email: 'recruiter@demo.com', password: 'Recruiter123!' });

    expect(login.status).toBe(200);
    const token = login.body.data.token;
    const authHeader = `Bearer ${token}`;

    const job = await request(app)
      .post('/jobs')
      .set('Authorization', authHeader)
      .send({
        title: 'Frontend Developer',
        description: 'Build UI for candidates',
        required_skills: ['React', 'JavaScript', 'CSS'],
        preferred_skills: ['Next.js', 'Tailwind CSS'],
        min_experience: 3
      });

    expect(job.status).toBe(201);

    const resumePath = await createResumeFile();
    const upload = await request(app)
      .post('/candidates/upload')
      .field('name', 'Jest Candidate')
      .field('email', 'jest@example.com')
      .field('phone', '1112223333')
      .field('jobId', job.body.data.job.id)
      .attach('resume', resumePath);

    expect(upload.status).toBe(201);

    await new Promise((resolve) => setTimeout(resolve, 1200));

    const workflow = await request(app)
      .get(`/workflow/${upload.body.data.workflow.id}`)
      .set('Authorization', authHeader);

    expect(workflow.status).toBe(200);
    expect(workflow.body.data.workflow.status).toBe('waiting_approval');
    expect(workflow.body.data.workflow.current_state).toBe('waiting_approval');
  });
});
