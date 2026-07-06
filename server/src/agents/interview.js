async function interviewAgent(context) {
  const missing = context.matching?.missing_skills || [];
  const required = context.hiringSpec?.required_skills || [];

  return {
    interview: {
      rounds: Number(context.hiringSpec?.interview_rounds || 2),
      questions: [
        `Tell us how you have used ${required[0] || "React"} in production.`,
        `How do you approach learning a missing skill like ${missing[0] || "TypeScript"}?`,
        "Describe a project where you improved performance or UX."
      ],
      coding_tasks: [
        "Build a responsive component from a Figma-like brief.",
        "Implement a stateful search and filter workflow."
      ],
      rubric: ["communication", "problem solving", "architecture", "ownership"]
    }
  };
}

module.exports = { interviewAgent };
