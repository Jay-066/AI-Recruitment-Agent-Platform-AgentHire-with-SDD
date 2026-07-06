const { getHiringSpec } = require("./specService");
const { listDocuments } = require("./stateStore");

function tokenize(text) {
  return String(text)
    .toLowerCase()
    .replace(/[^a-z0-9+\s.#-]/g, " ")
    .split(/\s+/)
    .filter(Boolean);
}

function similarityScore(a, b) {
  const aSet = new Set(tokenize(a));
  const bSet = new Set(tokenize(b));
  let matches = 0;
  for (const token of aSet) {
    if (bSet.has(token)) matches += 1;
  }
  return matches / Math.max(aSet.size, bSet.size, 1);
}

async function retrieveContext(query, topK = 5) {
  const hiringSpec = getHiringSpec();
  const documents = await listDocuments();
  const corpus = [
    {
      id: "hiring-spec",
      source: "specs/hiring/frontend-developer.json",
      text: JSON.stringify(hiringSpec, null, 2)
    },
    ...documents.map((document) => ({
      id: document.id,
      source: document.source,
      text: document.text
    }))
  ];

  return corpus
    .map((document) => ({
      ...document,
      score: similarityScore(query, document.text)
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, topK)
    .map((document) => ({
      source: document.source,
      score: Number(document.score.toFixed(3)),
      text: document.text.slice(0, 700)
    }));
}

module.exports = { retrieveContext };
