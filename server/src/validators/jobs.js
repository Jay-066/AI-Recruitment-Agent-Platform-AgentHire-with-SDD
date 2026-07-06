const { z } = require("./common");

const jobSchema = z.object({
  body: z.object({
    title: z.string().min(3),
    description: z.string().min(10),
    required_skills: z.array(z.string().min(1)).default([]),
    preferred_skills: z.array(z.string().min(1)).default([]),
    min_experience: z.number().nonnegative().default(0)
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
    min_experience: z.number().nonnegative().optional()
  })
});

module.exports = { jobSchema, jobUpdateSchema };
