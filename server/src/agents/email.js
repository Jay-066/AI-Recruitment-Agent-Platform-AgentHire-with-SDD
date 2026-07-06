async function emailAgent(context) {
  const candidate = context.candidate || {};
  const decision = context.shortlisting?.decision || "review";
  const emailType = decision === "shortlist" ? "interview_invite" : decision === "hold" ? "follow_up" : "rejection";

  return {
    email: {
      to: candidate.email || "",
      type: emailType,
      subject:
        emailType === "interview_invite"
          ? "Next step in your application"
          : emailType === "follow_up"
          ? "Your application is under review"
          : "Application update",
      status: "queued"
    }
  };
}

module.exports = { emailAgent };
