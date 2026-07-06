async function shortlistingAgent(context) {
  const score = context.matching?.match_score || 0;
  const minimum = Number(context.hiringSpec?.minimum_score || 75);
  const holdThreshold = Math.max(minimum - 15, 60);

  let decision = "reject";
  let status = "rejected";
  if (score >= minimum) {
    decision = "shortlist";
    status = "shortlisted";
  } else if (score >= holdThreshold) {
    decision = "hold";
    status = "on_hold";
  }

  return {
    shortlisting: {
      decision,
      status,
      threshold: minimum
    }
  };
}

module.exports = { shortlistingAgent };
