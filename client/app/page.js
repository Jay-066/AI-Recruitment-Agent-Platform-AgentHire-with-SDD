import Link from 'next/link';
import { ArrowRight, BookOpenCheck, Bot, Layers3, ShieldCheck, Sparkles, Workflow } from 'lucide-react';
import { Button, Badge, Card, StatCard, SectionHeading } from '@/components/ui';
import { FaqList } from '@/features/home/FaqList';

const features = [
  {
    icon: Bot,
    title: 'Multi-agent automation',
    description: 'Resume parsing, matching, shortlisting, interviews, and email follow-through run as discrete agents.'
  },
  {
    icon: Workflow,
    title: 'Visual workflow control',
    description: 'Every execution step is visible, auditable, retryable, and resumable with approval pauses.'
  },
  {
    icon: ShieldCheck,
    title: 'Spec-Driven Development',
    description: 'Workflow order, score thresholds, interview rounds, and retries are read from /specs instead of being hardcoded.'
  },
  {
    icon: Layers3,
    title: 'RAG-backed intelligence',
    description: 'Hiring policies and organizational context are retrieved into each decision loop.'
  }
];

const actorTones = {
  Recruiter: 'warn',
  Candidate: 'success',
  System: 'neutral',
  Agents: 'info'
};

const steps = [
  {
    title: 'Recruiter creates a job spec',
    actor: 'Recruiter',
    text: 'Title, description, required and preferred skills, and minimum experience become the spec every agent scores against.'
  },
  {
    title: 'Candidate applies publicly',
    actor: 'Candidate',
    text: 'Each job gets a public page where candidates upload a resume with their contact details. No account needed.'
  },
  {
    title: 'Resume upload starts the workflow',
    actor: 'System',
    text: 'A workflow is created instantly and the Resume Parser extracts skills, experience, and education.'
  },
  {
    title: 'AI scores and shortlists the application',
    actor: 'Agents',
    text: 'The Embedding and Matching agents score fit out of 100, then the Shortlisting agent shortlists, holds, or rejects.'
  },
  {
    title: 'Recruiter approves or rejects the next step',
    actor: 'Recruiter',
    text: 'Approving runs the Interview and Email agents. Rejecting closes the application.'
  }
];

// Mirrors specs/workflow/default-hiring-workflow.json and the agents in server/src/agents.
const highlights = [
  {
    label: 'AI agents',
    value: '6',
    hint: 'Resume to email',
    tone: 'info',
    details: {
      heading: 'Pipeline order',
      items: [
        { marker: 1, title: 'Resume Parser', text: 'Extracts skills, experience, education, and contact details.' },
        { marker: 2, title: 'Embedding Agent', text: 'Builds vectors for the resume, job, and hiring spec.' },
        { marker: 3, title: 'Matching Agent', text: 'Scores fit out of 100 and flags missing required skills.' },
        { marker: 4, title: 'Shortlisting Agent', text: 'Shortlists, holds, or rejects against the minimum score.' },
        { marker: 'gate', title: 'Recruiter approval', text: 'The workflow pauses here for your decision.' },
        { marker: 5, title: 'Interview Agent', text: 'Plans rounds, questions, coding tasks, and a rubric.' },
        { marker: 6, title: 'Email Agent', text: 'Queues an interview invite, follow-up, or rejection email.' }
      ]
    }
  },
  {
    label: 'Workflow states',
    value: 'Trackable',
    hint: 'Auditable logs',
    tone: 'success',
    details: {
      heading: 'States a workflow moves through',
      items: [
        { marker: 'info', title: 'Running', text: 'Agents process the application step by step.' },
        { marker: 'warn', title: 'Waiting approval', text: 'Paused after shortlisting until a recruiter decides.' },
        { marker: 'success', title: 'Completed', text: 'Interview plan is ready and the candidate email is queued.' },
        { marker: 'danger', title: 'Rejected', text: 'Closed by a low match score or by the recruiter.' }
      ],
      footnote: 'Every agent attempt is logged, and a failing agent is retried up to 3 times.'
    }
  },
  {
    label: 'Approval gate',
    value: 'Human-in-loop',
    hint: 'Recruiter control',
    tone: 'warn',
    details: {
      heading: 'How the gate works',
      items: [
        { marker: 1, title: 'Agents score and shortlist', text: 'Low scores are rejected automatically.' },
        { marker: 2, title: 'Workflow pauses', text: 'The candidate waits on the Workflows page.' },
        { marker: 3, title: 'You approve or reject', text: 'Rejecting closes the application.' },
        { marker: 4, title: 'Agents finish the job', text: 'The interview plan and email are generated after approval.' }
      ]
    }
  },
  {
    label: 'Interface',
    value: 'Modern',
    hint: 'Smooth motion',
    tone: 'neutral',
    details: {
      heading: 'Built into the interface',
      items: [
        { marker: 'check', title: 'Light, dark, and system themes' },
        { marker: 'check', title: 'Animated page and tab transitions' },
        { marker: 'check', title: 'Visual workflow graph with live node states' },
        { marker: 'check', title: 'Public job pages: candidates apply without an account' },
        { marker: 'check', title: 'Responsive from phone to desktop' }
      ]
    }
  }
];

const faqs = [
  {
    question: 'What is Agentic Hire AI?',
    answer:
      'A multi-agent recruitment platform built with Spec-Driven Development (SDD). Six AI agents work through every application in order, from parsing the resume to drafting the candidate email, while recruiters approve each candidate before interviews are planned.'
  },
  {
    question: 'How do the AI agents work together?',
    answer:
      'They run as one pipeline: Resume Parser, Embedding, Matching, Shortlisting, a recruiter approval pause, then Interview and Email. Each agent builds on the output of the one before it, every attempt is logged, and you can follow a run live on the workflow graph.'
  },
  {
    question: 'What is Spec-Driven Development (SDD)?',
    answer:
      'SDD makes a written specification the single source of truth. Agentic Hire AI was built from a product spec (spec.md) that defines its routes, data, and agent contracts, and at runtime its hiring rules (workflow order, minimum score, interview rounds, and retry policy) are read from JSON files in /specs instead of being hardcoded.'
  },
  {
    question: 'How does SDD help hiring teams?',
    answer:
      'Every candidate is judged against the same written rules, each decision can be traced back to a spec, and changing your process means editing a spec file rather than code. The specs are read from disk on every workflow run, so changes apply without a redeploy.',
    link: { href: '/sdd', label: 'Read how SDD helps' }
  },
  {
    question: 'Do recruiters stay in control?',
    answer:
      'Yes. The workflow spec includes a human approval step after shortlisting, so every workflow pauses for a recruiter decision. Approving lets the Interview and Email agents run; rejecting closes the application.'
  }
];

export default function HomePage() {
  return (
    <main>
      <section className='mx-auto max-w-7xl px-4 py-16 md:px-6 md:py-24'>
        <div className='grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center'>
          <div className='animate-fadeUp'>
            <Badge tone='info'>Multi-Agent Recruitment Platform</Badge>
            <h1 className='mt-6 max-w-4xl text-5xl font-semibold leading-[1.02] text-fg md:text-7xl'>
              Autonomous hiring, built with{' '}
              <span className='bg-gradient-to-r from-sky-500 to-emerald-500 bg-clip-text text-transparent dark:from-sky-300 dark:to-emerald-200'>
                Spec-Driven Development.
              </span>
            </h1>
            <p className='mt-6 max-w-2xl text-lg leading-8 text-fg/65'>
              Recruiters define hiring intent, candidates apply through public pages, and a multi-agent workflow parses,
              scores, shortlists, and escalates with human approval checkpoints.
            </p>
            <div className='mt-8 flex flex-wrap gap-3'>
              <Link href='/login'>
                <Button className='px-6 py-3 text-base'>Open dashboard <ArrowRight className='ml-2 h-4 w-4 transition-transform duration-300 ease-out-expo group-hover:translate-x-1' /></Button>
              </Link>
              <Link href='/sdd'>
                <Button variant='secondary' className='px-6 py-3 text-base'>
                  <BookOpenCheck className='mr-2 h-4 w-4 transition-transform duration-300 ease-out-expo group-hover:-rotate-6 group-hover:scale-110' />
                  Why SDD?
                </Button>
              </Link>
            </div>
          </div>

          <Card className='relative animate-fadeUp overflow-hidden p-6 [animation-delay:150ms] md:p-8'>
            <div className='absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(123,170,247,0.16),transparent_35%),radial-gradient(circle_at_bottom_left,rgba(142,230,168,0.16),transparent_35%)]' />
            <div className='relative'>
              <div className='flex items-center justify-between'>
                <div>
                  <p className='text-xs uppercase tracking-[0.28em] text-fg/45'>Live pipeline</p>
                  <h2 className='mt-2 text-2xl font-semibold text-fg'>Recruitment workflow status</h2>
                </div>
                <Sparkles className='h-6 w-6 text-emerald-600 dark:text-emerald-200' />
              </div>
              <p className='mt-3 text-sm leading-6 text-fg/60'>
                What happens from the moment a job is posted to the recruiter&apos;s final call.
              </p>
              <ol className='stagger mt-5 space-y-3'>
                {steps.map((step, index) => (
                  <li
                    key={step.title}
                    className='flex gap-3.5 rounded-2xl border border-fg/[0.08] bg-fg/5 px-4 py-3.5 transition-[transform,background-color,border-color] duration-300 ease-out-expo hover:translate-x-1 hover:border-fg/15 hover:bg-fg/[0.08]'
                  >
                    <div className='flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-fg text-sm font-semibold text-bg'>
                      {index + 1}
                    </div>
                    <div className='min-w-0'>
                      <div className='flex flex-wrap items-center gap-x-2 gap-y-1'>
                        <span className='text-sm font-medium text-fg'>{step.title}</span>
                        <Badge tone={actorTones[step.actor]} className='px-2 py-0.5 text-[10px] tracking-[0.14em]'>{step.actor}</Badge>
                      </div>
                      <p className='mt-1 text-xs leading-5 text-fg/55'>{step.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </Card>
        </div>

        <div className='stagger mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4'>
          {highlights.map((highlight) => (
            <StatCard key={highlight.label} {...highlight} />
          ))}
        </div>
      </section>

      <section className='mx-auto max-w-7xl px-4 pb-20 md:px-6'>
        <SectionHeading
          eyebrow='Platform'
          title='Everything the spec asked for, organized into a single execution model.'
          description='The backend keeps business rules in /specs, the frontend is completely inside /client, and the workflow engine orchestrates the recruitment lifecycle.'
        />
        <div className='stagger grid gap-4 md:grid-cols-2 xl:grid-cols-4'>
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <Card key={feature.title} interactive className='group h-full'>
                <Icon className='h-6 w-6 text-emerald-600 transition-transform duration-500 ease-spring group-hover:-rotate-6 group-hover:scale-110 dark:text-emerald-200' />
                <h3 className='mt-4 text-xl font-semibold text-fg'>{feature.title}</h3>
                <p className='mt-3 text-sm leading-6 text-fg/60'>{feature.description}</p>
              </Card>
            );
          })}
        </div>
      </section>

      <section id='faq' className='mx-auto max-w-7xl scroll-mt-24 px-4 pb-24 md:px-6'>
        <div className='grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-start'>
          <div className='lg:sticky lg:top-28'>
            <SectionHeading
              eyebrow='FAQ'
              title='Questions recruiters ask before switching on the agents.'
              description='What Agentic Hire AI is, how its agents work, and why it is built with Spec-Driven Development (SDD).'
            />
            <Card className='mt-2'>
              <p className='text-sm leading-6 text-fg/65'>
                See it in action: create a job, apply with a resume, and watch each agent update the workflow graph.
              </p>
              <Link href='/login' className='mt-4 inline-block rounded-2xl'>
                <Button>Open dashboard <ArrowRight className='ml-2 h-4 w-4 transition-transform duration-300 ease-out-expo group-hover:translate-x-1' /></Button>
              </Link>
            </Card>
          </div>
          <FaqList items={faqs} />
        </div>
      </section>
    </main>
  );
}

