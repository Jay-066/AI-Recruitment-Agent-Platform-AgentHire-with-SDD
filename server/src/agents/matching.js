const { retrieveContext } = require("../services/ragService");

function computeScore(parsedResume, job, hiringSpec) {
  const resumeSkills = new Set((parsedResume.skills || []).map((skill) => skill.toLowerCase()));
  const required = (job.required_skills || hiringSpec.required_skills || []).map((skill) => skill.toLowerCase());
  const preferred = (job.preferred_skills || hiringSpec.preferred_skills || []).map((skill) => skill.toLowerCase());

  const requiredHits = required.filter((skill) => resumeSkills.has(skill)).length;
  const preferredHits = preferred.filter((skill) => resumeSkills.has(skill)).length;
  const expBonus = Math.min(Number(parsedResume.experience || 0) * 4, 20);
  const requiredScore = required.length ? (requiredHits / required.length) * 60 : 40;
  const preferredScore = preferred.length ? (preferredHits / preferred.length) * 20 : 0;
  return Math.min(Math.round(requiredScore + preferredScore + expBonus), 100);
}

async function matchingAgent(context) {
  const retrievedContext = await retrieveContext(
    `${context.job?.title || ""} ${JSON.stringify(context.hiringSpec || {})} ${JSON.stringify(context.parsedResume || {})}`
  );
  const score = computeScore(context.parsedResume || {}, context.job || {}, context.hiringSpec || {});
  const missingSkills = (context.job?.required_skills || context.hiringSpec?.required_skills || []).filter(
    (skill) => !(context.parsedResume?.skills || []).some((candidateSkill) => candidateSkill.toLowerCase() === skill.toLowerCase())
  );

  return {
    retrievedContext,
    matching: {
      match_score: score,
      missing_skills: missingSkills,
      recommendation: score >= (context.hiringSpec?.minimum_score || 75) ? "Shortlist" : "Review"
    }
  };
}

module.exports = { matchingAgent, computeScore };
