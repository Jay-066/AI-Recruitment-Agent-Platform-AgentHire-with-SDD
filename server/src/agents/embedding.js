function hashVector(text) {
  const vector = Array.from({ length: 16 }, () => 0);
  String(text)
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .forEach((token, index) => {
      const bucket = index % vector.length;
      let hash = 0;
      for (let i = 0; i < token.length; i += 1) {
        hash = (hash * 31 + token.charCodeAt(i)) % 9973;
      }
      vector[bucket] = (vector[bucket] + hash) % 1000;
    });
  return vector;
}

async function embeddingAgent(context) {
  const resumeText = context.parsed_resume_text || JSON.stringify(context.parsedResume || {});
  return {
    embeddings: {
      resume: hashVector(resumeText),
      job: hashVector(JSON.stringify(context.job || {})),
      spec: hashVector(JSON.stringify(context.hiringSpec || {}))
    }
  };
}

module.exports = { embeddingAgent, hashVector };
