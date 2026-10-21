export function cn(...parts) {
  return parts.filter(Boolean).join(' ');
}

export const appShellClasses = 'surface-grid min-h-screen bg-aurora text-fg';

export function initials(name) {
  return (name || 'Recruiter')
    .split(/\s+/)
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
}

const labels = {
  resume_upload: 'Resume upload',
  resume_parser: 'Resume Parser',
  embedding_agent: 'Embedding Agent',
  matching_agent: 'Matching Agent',
  shortlisting_agent: 'Shortlisting Agent',
  human_approval: 'Recruiter approval',
  interview_agent: 'Interview Agent',
  email_agent: 'Email Agent'
};

// Readable label for a workflow step or status: 'shortlisting_agent' -> 'Shortlisting Agent',
// 'waiting_approval' -> 'Waiting approval'.
export function humanize(value) {
  if (!value) return '';
  if (labels[value]) return labels[value];
  const words = value.replaceAll('_', ' ');
  return words.charAt(0).toUpperCase() + words.slice(1);
}

const statusTones = {
  completed: 'success',
  shortlisted: 'success',
  success: 'success',
  approved: 'success',
  on_hold: 'warn',
  waiting_approval: 'warn',
  rejected: 'danger',
  failed: 'danger',
  running: 'info',
  parsed: 'info'
};

// Badge tone for candidate, workflow, and step statuses.
export function statusTone(status) {
  return statusTones[status] || 'neutral';
}

export function formatDate(value) {
  if (!value) return '';
  return new Date(value).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' });
}
