const { z } = require("./common");

const workflowStartSchema = z.object({
  body: z.object({
    candidateId: z.string().min(1),
    jobId: z.string().min(1),
    resumePath: z.string().min(1)
  })
});

const workflowActionSchema = z.object({
  body: z.object({
    workflowId: z.string().min(1),
    decision: z.boolean().optional().default(true)
  })
});

const workflowRetrySchema = z.object({
  body: z.object({
    workflowId: z.string().min(1)
  })
});

module.exports = { workflowStartSchema, workflowActionSchema, workflowRetrySchema };
