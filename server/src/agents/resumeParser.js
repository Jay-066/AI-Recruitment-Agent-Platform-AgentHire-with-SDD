const pdfParse = require('pdf-parse');

function parseResumeText(text) {
  const skills = [
    'React',
    'JavaScript',
    'CSS',
    'HTML',
    'Next.js',
    'Tailwind CSS',
    'Node.js',
    'Express',
    'MongoDB',
    'TypeScript'
  ].filter((skill) => new RegExp(skill.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i').test(text));

  const email = text.match(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i)?.[0] || '';
  const phone = text.match(/(\+?\d[\d\s-]{8,}\d)/)?.[0] || '';
  const experience = text.match(/(\d+)\+?\s+years?/i)?.[1] || '0';

  return {
    name: text.match(/name[:\s]+([^\n\r]+)/i)?.[1]?.trim() || 'Candidate',
    skills,
    experience: Number(experience),
    education: text.match(/education[:\s]+([^\n\r]+)/i)?.[1]?.trim() || 'Not specified',
    email,
    phone
  };
}

async function parseResumeAgent(context) {
  const fs = require('fs/promises');
  const filePath = context.workflow.resume_path;
  const buffer = await fs.readFile(filePath);

  let text = '';
  try {
    const parsed = await pdfParse(buffer);
    text = parsed.text || '';
  } catch (_error) {
    text = buffer.toString('utf8');
  }

  if (!text.trim()) {
    text = buffer.toString('latin1');
  }

  const parsedResume = parseResumeText(text);

  return {
    parsedResume,
    parsed_resume_text: text
  };
}

module.exports = { parseResumeAgent, parseResumeText };
