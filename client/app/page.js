import Link from 'next/link';
import { ArrowRight, Bot, Layers3, ShieldCheck, Sparkles, Workflow } from 'lucide-react';
import { Button, Badge, Card, StatCard, SectionHeading } from '@/components/ui';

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
    title: 'Spec-driven rules',
    description: 'Scoring, thresholds, retries, and prompts are sourced from /specs instead of being hardcoded.'
  },
  {
    icon: Layers3,
    title: 'RAG-backed intelligence',
    description: 'Hiring policies and organizational context are retrieved into each decision loop.'
  }
];

const steps = [
  'Recruiter creates a job spec',
  'Candidate applies publicly',
  'Resume upload starts the workflow',
  'AI scores and shortlists the application',
  'Recruiter approves or rejects the next step'
];

export default function HomePage() {
  return (
    <main className='surface-grid'>
      <section className='mx-auto max-w-7xl px-4 py-16 md:px-6 md:py-24'>
        <div className='grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center'>
          <div className='animate-fadeUp'>
            <Badge tone='info'>AI Recruitment Organization</Badge>
            <h1 className='mt-6 max-w-4xl text-5xl font-semibold leading-[1.02] text-white md:text-7xl'>
              A spec-driven recruitment OS built for autonomous workflows.
            </h1>
            <p className='mt-6 max-w-2xl text-lg leading-8 text-white/65'>
              Recruiters define hiring intent, candidates apply through public pages, and a multi-agent workflow parses,
              scores, shortlists, and escalates with human approval checkpoints.
            </p>
            <div className='mt-8 flex flex-wrap gap-3'>
              <Link href='/login'>
                <Button className='px-6 py-3 text-base'>Open dashboard <ArrowRight className='ml-2 h-4 w-4' /></Button>
              </Link>
              <Link href='/signup'>
                <Button variant='secondary' className='px-6 py-3 text-base'>Create account</Button>
              </Link>
            </div>
            <div className='mt-8 flex flex-wrap gap-3 text-sm text-white/55'>
              <span className='rounded-full border border-white/10 bg-white/5 px-3 py-2'>Next.js 15</span>
              <span className='rounded-full border border-white/10 bg-white/5 px-3 py-2'>Express</span>
              <span className='rounded-full border border-white/10 bg-white/5 px-3 py-2'>MongoDB</span>
              <span className='rounded-full border border-white/10 bg-white/5 px-3 py-2'>LangGraph</span>
            </div>
          </div>

          <Card className='relative overflow-hidden p-6 md:p-8'>
            <div className='absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(123,170,247,0.16),transparent_35%),radial-gradient(circle_at_bottom_left,rgba(142,230,168,0.16),transparent_35%)]' />
            <div className='relative'>
              <div className='flex items-center justify-between'>
                <div>
                  <p className='text-xs uppercase tracking-[0.28em] text-white/45'>Live pipeline</p>
                  <h2 className='mt-2 text-2xl font-semibold text-white'>Recruitment workflow status</h2>
                </div>
                <Sparkles className='h-6 w-6 text-emerald-200' />
              </div>
              <div className='mt-6 space-y-3'>
                {steps.map((step, index) => (
                  <div key={step} className='flex items-center gap-3 rounded-2xl border border-white/[0.08] bg-white/5 px-4 py-3'>
                    <div className='flex h-8 w-8 items-center justify-center rounded-xl bg-white text-sm font-semibold text-slate-950'>
                      {index + 1}
                    </div>
                    <div className='text-sm text-white/80'>{step}</div>
                  </div>
                ))}
              </div>
            </div>
          </Card>
        </div>

        <div className='mt-10 grid gap-4 md:grid-cols-4'>
          <StatCard label='AI agents' value='6' hint='Resume to email' tone='info' />
          <StatCard label='Workflow states' value='Trackable' hint='Auditable logs' tone='success' />
          <StatCard label='Approval gate' value='Human-in-loop' hint='Recruiter control' tone='warn' />
          <StatCard label='Interface' value='Modern' hint='Smooth motion' tone='neutral' />
        </div>
      </section>

      <section className='mx-auto max-w-7xl px-4 pb-20 md:px-6'>
        <SectionHeading
          eyebrow='Platform'
          title='Everything the spec asked for, organized into a single execution model.'
          description='The backend keeps business rules in /specs, the frontend is completely inside /client, and the workflow engine orchestrates the recruitment lifecycle.'
        />
        <div className='grid gap-4 md:grid-cols-2 xl:grid-cols-4'>
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <Card key={feature.title} className='h-full'>
                <Icon className='h-6 w-6 text-emerald-200' />
                <h3 className='mt-4 text-xl font-semibold text-white'>{feature.title}</h3>
                <p className='mt-3 text-sm leading-6 text-white/60'>{feature.description}</p>
              </Card>
            );
          })}
        </div>
      </section>
    </main>
  );
}

