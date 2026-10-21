'use client';

import { useId, useState } from 'react';
import { Check, FileJson } from 'lucide-react';
import { cn } from '@/lib/utils';

// Mirrors the runtime spec files in /specs at the repository root.
const specs = [
  {
    id: 'workflow',
    label: 'Workflow',
    file: 'specs/workflow/default-hiring-workflow.json',
    summary: 'The order the agents run in, including where every workflow stops for a human.',
    json: {
      workflow: ['resume_parser', 'embedding_agent', 'matching_agent', 'shortlisting_agent', 'human_approval', 'interview_agent', 'email_agent']
    },
    controls: [
      'The sequence the workflow engine walks through, one step at a time',
      'human_approval marks where every workflow pauses for a recruiter',
      'The workflow graph on the dashboard is drawn from this list'
    ]
  },
  {
    id: 'hiring',
    label: 'Hiring rules',
    file: 'specs/hiring/frontend-developer.json',
    summary: 'What a strong candidate looks like and how high the bar is.',
    json: {
      role: 'Frontend Developer',
      required_skills: ['React', 'JavaScript', 'CSS'],
      preferred_skills: ['Next.js', 'Tailwind CSS'],
      minimum_score: 75,
      interview_rounds: 2
    },
    controls: [
      'minimum_score is the shortlist threshold; scores up to 15 points below it are held for review',
      'interview_rounds sets how many rounds the Interview Agent plans',
      'The skill lists are used when a job does not define its own'
    ]
  },
  {
    id: 'retry',
    label: 'Retry policy',
    file: 'specs/system/retry-policy.json',
    summary: 'How the platform recovers when an agent fails.',
    json: { max_retries: 3, retry_delay_ms: 5000 },
    controls: [
      'max_retries is how many attempts each agent gets',
      'retry_delay_ms is the wait between attempts (5 seconds)',
      'Every attempt, failed or not, is written to the workflow log'
    ]
  }
];

const TOKEN = /("(?:[^"\\]|\\.)*")(\s*:)?|(-?\d+(?:\.\d+)?)|([{}[\],])/g;

// Minimal JSON syntax highlighting rendered as React nodes.
function highlight(line) {
  const nodes = [];
  let cursor = 0;
  for (const match of line.matchAll(TOKEN)) {
    if (match.index > cursor) nodes.push(line.slice(cursor, match.index));
    const [text, string, colon, number] = match;
    if (string && colon) {
      nodes.push(<span key={match.index} className='text-sky-700 dark:text-sky-300'>{string}</span>, colon);
    } else if (string) {
      nodes.push(<span key={match.index} className='text-emerald-700 dark:text-emerald-300'>{string}</span>);
    } else if (number) {
      nodes.push(<span key={match.index} className='text-amber-700 dark:text-amber-300'>{number}</span>);
    } else {
      nodes.push(<span key={match.index} className='text-fg/40'>{text}</span>);
    }
    cursor = match.index + text.length;
  }
  if (cursor < line.length) nodes.push(line.slice(cursor));
  return nodes;
}

export function SpecExplorer() {
  const [activeIndex, setActiveIndex] = useState(0);
  const baseId = useId();
  const active = specs[activeIndex];

  function handleKeyDown(event) {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
    if (!step) return;
    event.preventDefault();
    const next = (activeIndex + step + specs.length) % specs.length;
    setActiveIndex(next);
    event.currentTarget.querySelectorAll('[role="tab"]')[next].focus();
  }

  return (
    <div>
      <div
        role='tablist'
        aria-label='Runtime spec files'
        onKeyDown={handleKeyDown}
        className='relative grid w-full max-w-md grid-cols-3 rounded-2xl border border-fg/10 bg-fg/5 p-1'
      >
        <span
          aria-hidden='true'
          className='absolute bottom-1 left-1 top-1 w-[calc((100%-0.5rem)/3)] rounded-xl bg-fg shadow-glow transition-transform duration-500 ease-spring'
          style={{ transform: `translateX(${activeIndex * 100}%)` }}
        />
        {specs.map((spec, index) => (
          <button
            key={spec.id}
            id={`${baseId}-tab-${spec.id}`}
            type='button'
            role='tab'
            aria-selected={index === activeIndex}
            aria-controls={`${baseId}-panel`}
            tabIndex={index === activeIndex ? 0 : -1}
            onClick={() => setActiveIndex(index)}
            className={cn(
              'relative z-10 rounded-xl px-3 py-2 text-sm font-medium transition-colors duration-300',
              index === activeIndex ? 'text-bg' : 'text-fg/60 hover:text-fg'
            )}
          >
            {spec.label}
          </button>
        ))}
      </div>

      <div
        key={active.id}
        id={`${baseId}-panel`}
        role='tabpanel'
        aria-labelledby={`${baseId}-tab-${active.id}`}
        className='mt-5 grid animate-fadeIn gap-5 lg:grid-cols-[1.1fr_0.9fr]'
      >
        <div className='overflow-hidden rounded-[24px] border border-fg/10 bg-bg/70'>
          <div className='flex items-center gap-2 border-b border-fg/10 px-4 py-3 text-xs text-fg/55'>
            <FileJson className='h-4 w-4 text-sky-600 dark:text-sky-300' />
            <span className='truncate font-mono'>{active.file}</span>
          </div>
          <pre className='overflow-x-auto p-4 font-mono text-[13px] leading-6 text-fg/80'>
            {JSON.stringify(active.json, null, 2)
              .split('\n')
              .map((line, index) => (
                <div key={index}>{highlight(line)}</div>
              ))}
          </pre>
        </div>
        <div className='rounded-[24px] border border-fg/10 bg-fg/[0.03] p-5'>
          <p className='text-xs font-semibold uppercase tracking-[0.22em] text-fg/45'>What it controls</p>
          <p className='mt-2 text-sm leading-6 text-fg/70'>{active.summary}</p>
          <ul className='stagger mt-4 space-y-3'>
            {active.controls.map((control) => (
              <li key={control} className='flex gap-3 text-sm leading-6 text-fg/75'>
                <span className='mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-emerald-500/15 text-emerald-700 dark:text-emerald-200'>
                  <Check className='h-3.5 w-3.5' />
                </span>
                {control}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
