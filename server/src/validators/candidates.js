const { z } = require("./common");

const candidateStartSchema = z.object({
  body: z.object({
    name: z.string().min(2),
    email: z.string().email(),
    phone: z.string().min(5).optional().default(""),
    jobId: z.string().min(1)
  })
});

module.exports = { candidateStartSchema };
