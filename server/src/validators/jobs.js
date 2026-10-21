const { z } = require("./common");

const WORK_MODES = ["On-site", "Hybrid", "Remote"];
const EMPLOYMENT_TYPES = ["Full-time", "Part-time", "Contract", "Internship"];

const lines = z.array(z.string().trim().min(1).max(300)).max(20);

// Job-description fields shown on the public job page. All optional so existing jobs stay valid.
const jobDetails = {
  location: z.string().trim().max(120).optional(),
  work_mode: z.enum(WORK_MODES).optional(),
  employment_type: z.enum(EMPLOYMENT_TYPES).optional(),
  compensation: z.string().trim().max(120).optional(),
  responsibilities: lines.optional(),
  benefits: lines.optional(),
  posted_on: z.array(z.string().trim().min(1).max(60)).max(12).optional()
};

const jobSchema = z.object({
  body: z.object({
    title: z.string().min(3),
    description: z.string().min(10),
    required_skills: z.array(z.string().min(1)).default([]),
    preferred_skills: z.array(z.string().min(1)).default([]),
    min_experience: z.number().nonnegative().default(0),
    ...jobDetails
  })
});

const jobUpdateSchema = z.object({
  params: z.object({
    id: z.string().min(1)
  }),
  body: z.object({
    title: z.string().min(3).optional(),
    description: z.string().min(10).optional(),
    required_skills: z.array(z.string().min(1)).optional(),
    preferred_skills: z.array(z.string().min(1)).optional(),
    min_experience: z.number().nonnegative().optional(),
    ...jobDetails
  })
});

module.exports = { jobSchema, jobUpdateSchema, WORK_MODES, EMPLOYMENT_TYPES };
