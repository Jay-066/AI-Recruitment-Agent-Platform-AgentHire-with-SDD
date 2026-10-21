import Link from 'next/link';
import {
  ArrowRight,
  Bot,
  Check,
  ClipboardCheck,
  EyeOff,
  FileQuestion,
  FileText,
  GitPullRequest,
  PencilLine,
  RefreshCw,
  Scale,
  ScrollText,
  ShieldCheck,
  Timer,
  Users,
  X,
  Zap
} from 'lucide-react';
import { Badge, Button, Card, SectionHeading } from '@/components/ui';
import { SpecExplorer } from '@/features/sdd/SpecExplorer';

export const metadata = {
  title: 'Spec-Driven Development (SDD) · Agentic Hire AI',
  description: 'Why recruiting needs Spec-Driven Development, how Agentic Hire AI applies it, and how it helps hiring teams.'
};

const needs = [
  {
    icon: EyeOff,
    title: 'Rules hidden in code',
    text: 'When thresholds and scoring live inside if-statements, only engineers can see or change how candidates are judged.'
  },
  {
    icon: Scale,
    title: 'Inconsistent decisions',
    text: 'Without one written standard, every recruiter and every automated step can apply a slightly different bar.'
  },
  {
    icon: FileQuestion,
    title: 'No explanation trail',
    text: 'When someone asks why a candidate was rejected, you need the exact rule and score that produced the decision.'
  },
  {
    icon: Timer,
    title: 'Slow to change',
    text: 'Adjusting the hiring process should not wait on a code change, a review cycle, and a redeploy.'
  }
];

const specContents = ['Routes', 'Data collections', 'Agent contracts', 'APIs', 'Security rules', 'Tests'];

// The "NEVER hardcode" list from spec.md's core architectural principle.
const neverHardcode = ['Hiring thresholds', 'Workflow steps', 'Scoring logic', 'Retry policies', 'Prompt templates', 'Evaluation rules'];

const loop = [
  { icon: PencilLine, title: 'Write the spec', text: 'Define the workflow order, skills, score threshold, and retries in /specs.' },
  { icon: Bot, title: 'Agents run from it', text: 'Every workflow run reads the specs from disk, so agents always apply the current rules.' },
  { icon: ClipboardCheck, title: 'Review the outcome', text: 'Recruiters approve or reject at the approval gate and can inspect every agent log.' },
  { icon: RefreshCw, title: 'Refine the spec', text: 'Change a threshold or a step, and the next run follows it without a redeploy.' }
];

const benefits = [
  { icon: Scale, title: 'Consistent decisions', text: 'Every candidate for a role is scored against the same written rules.' },
  { icon: ScrollText, title: 'Explainable outcomes', text: 'Scores, thresholds, and agent logs trace each decision back to a spec.' },
  { icon: Zap, title: 'Change without redeploying', text: 'Edit a spec file and the next workflow run uses it, with no restart.' },
  { icon: Users, title: 'One source of truth', text: 'Recruiters, hiring managers, and engineers read and review the same document.' },
  { icon: ShieldCheck, title: 'Human checkpoints in writing', text: 'The recruiter approval step is declared in the workflow spec, visible to everyone.' },
  { icon: GitPullRequest, title: 'Reviewed like code', text: 'Specs live in version control, so every rule change is diffed, reviewed, and reversible.' }
];

function IconTile({ icon: Icon }) {
  return (
    <span className='flex h-10 w-10 items-center justify-center rounded-2xl border border-fg/10 bg-fg/5 text-emerald-600 transition-transform duration-500 ease-spring group-hover:-rotate-6 group-hover:scale-110 dark:text-emerald-200'>
      <Icon className='h-5 w-5' />
    </span>
  );
}

export default function SddPage() {
  return (
    <main>
      <section className='mx-auto max-w-7xl px-4 py-16 md:px-6 md:py-24'>
        <div className='grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center'>
          <div className='animate-fadeUp'>
            <Badge tone='info'>Spec-Driven Development (SDD)</Badge>
            <h1 className='mt-6 max-w-3xl text-5xl font-semibold leading-[1.04] text-fg md:text-6xl'>
              Write the spec first.{' '}
              <span className='bg-gradient-to-r from-sky-500 to-emerald-500 bg-clip-text text-transparent dark:from-sky-300 dark:to-emerald-200'>
                The agents follow it.
              </span>
            </h1>
            <p className='mt-6 max-w-2xl text-lg leading-8 text-fg/65'>
              Spec-Driven Development makes a written specification the single source of truth. Agentic Hire AI was built
              from one, and every hiring decision it automates is governed by spec files your team can read, review, and change.
            </p>
            <div className='mt-8 flex flex-wrap gap-3'>
              <Link href='/login'>
                <Button className='px-6 py-3 text-base'>
                  Open dashboard <ArrowRight className='ml-2 h-4 w-4 transition-transform duration-300 ease-out-expo group-hover:translate-x-1' />
                </Button>
              </Link>
              <Link href='/'>
                <Button variant='secondary' className='px-6 py-3 text-base'>Back to home</Button>
              </Link>
            </div>
          </div>

          <Card className='relative animate-fadeUp overflow-hidden p-6 [animation-delay:150ms] md:p-8'>
            <div className='absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(123,170,247,0.16),transparent_35%),radial-gradient(circle_at_bottom_left,rgba(142,230,168,0.16),transparent_35%)]' />
            <div className='relative'>
              <p className='text-xs uppercase tracking-[0.28em] text-fg/45'>The core rule</p>
              <h2 className='mt-2 text-2xl font-semibold text-fg'>Business rules come from specs, never from code</h2>
              <div className='stagger mt-6 space-y-3 font-mono text-[13px]'>
                <div className='rounded-2xl border border-rose-500/25 bg-rose-500/10 p-4'>
                  <div className='flex items-center gap-2 font-sans text-xs font-semibold uppercase tracking-[0.18em] text-rose-700 dark:text-rose-200'>
                    <X className='h-4 w-4' /> Hardcoded
                  </div>
                  <code className='mt-2 block text-fg/80 line-through decoration-rose-500/60'>if (score &gt; 75)</code>
                </div>
                <div className='rounded-2xl border border-emerald-500/25 bg-emerald-500/10 p-4'>
                  <div className='flex items-center gap-2 font-sans text-xs font-semibold uppercase tracking-[0.18em] text-emerald-700 dark:text-emerald-200'>
                    <Check className='h-4 w-4' /> SDD
                  </div>
                  <code className='mt-2 block text-fg/80'>if (score &gt; hiringSpec.minimum_score)</code>
                </div>
              </div>
              <p className='mt-5 text-sm leading-6 text-fg/55'>
                From spec.md, the specification Agentic Hire AI was built from. Thresholds, workflow steps, scoring logic, and retry
                policies must all come from /specs.
              </p>
            </div>
          </Card>
        </div>
      </section>

      <section className='mx-auto max-w-7xl px-4 pb-20 md:px-6'>
        <SectionHeading
          eyebrow='The need'
          title='Why recruiting needs Spec-Driven Development'
          description='Automated hiring makes decisions about people. Those decisions need rules that are visible, consistent, and easy to change.'
        />
        <div className='stagger grid gap-4 md:grid-cols-2 xl:grid-cols-4'>
          {needs.map((need) => (
            <Card key={need.title} interactive className='group h-full'>
              <IconTile icon={need.icon} />
              <h3 className='mt-4 text-lg font-semibold text-fg'>{need.title}</h3>
              <p className='mt-2 text-sm leading-6 text-fg/60'>{need.text}</p>
            </Card>
          ))}
        </div>
      </section>

      <section className='mx-auto max-w-7xl px-4 pb-20 md:px-6'>
        <SectionHeading
          eyebrow='How it works here'
          title='Two layers of specs drive Agentic Hire AI'
          description='One spec describes what the product must be. The others decide, at runtime, how every candidate is handled.'
        />
        <div className='grid gap-6 lg:grid-cols-[0.75fr_1.25fr]'>
          <Card className='h-full'>
            <div className='flex items-center gap-3'>
              <span className='flex h-8 w-8 items-center justify-center rounded-xl bg-fg text-sm font-semibold text-bg'>1</span>
              <h3 className='text-lg font-semibold text-fg'>The product spec</h3>
            </div>
            <div className='mt-4 flex items-center gap-2 text-sm text-fg/55'>
              <FileText className='h-4 w-4 text-sky-600 dark:text-sky-300' />
              <span className='font-mono'>spec.md</span>
            </div>
            <p className='mt-3 text-sm leading-6 text-fg/65'>
              Before the code, spec.md defined every route, data collection, agent contract, API, security rule, and test the
              platform needed. The implementation is built and checked against it.
            </p>
            <div className='stagger mt-5 flex flex-wrap gap-2'>
              {specContents.map((item) => (
                <Badge key={item}>{item}</Badge>
              ))}
            </div>
            <div className='mt-6 rounded-[24px] border border-fg/10 bg-fg/[0.03] p-5'>
              <p className='text-xs font-semibold uppercase tracking-[0.22em] text-fg/45'>Its core principle: never hardcode</p>
              <ul className='mt-4 grid gap-x-4 gap-y-3 sm:grid-cols-2'>
                {neverHardcode.map((item) => (
                  <li key={item} className='flex items-center gap-2.5 text-sm text-fg/75'>
                    <span className='flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-rose-500/15 text-rose-700 dark:text-rose-200'>
                      <X className='h-3.5 w-3.5' />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
              <p className='mt-4 text-sm leading-6 text-fg/55'>Each of these has to come from a spec, so it can be reviewed and changed without touching code.</p>
            </div>
          </Card>
          <Card className='h-full'>
            <div className='flex items-center gap-3'>
              <span className='flex h-8 w-8 items-center justify-center rounded-xl bg-fg text-sm font-semibold text-bg'>2</span>
              <h3 className='text-lg font-semibold text-fg'>Runtime specs</h3>
            </div>
            <p className='mb-5 mt-3 text-sm leading-6 text-fg/65'>
              Three JSON files in /specs hold the rules the agents apply to every application. Pick one to see what it controls.
            </p>
            <SpecExplorer />
          </Card>
        </div>
      </section>

      <section className='mx-auto max-w-7xl px-4 pb-20 md:px-6'>
        <SectionHeading
          eyebrow='The SDD loop'
          title='Write, run, review, refine'
          description='Specs are not written once and forgotten. Each hiring round teaches you something, and the spec is where that lesson lands.'
        />
        <ol className='stagger grid gap-4 md:grid-cols-2 xl:grid-cols-4'>
          {loop.map((step, index) => (
            <li key={step.title}>
              <Card interactive className='group relative h-full'>
                <div className='flex items-center justify-between'>
                  <IconTile icon={step.icon} />
                  <span className='text-xs font-semibold uppercase tracking-[0.22em] text-fg/40'>Step {index + 1}</span>
                </div>
                <h3 className='mt-4 text-lg font-semibold text-fg'>{step.title}</h3>
                <p className='mt-2 text-sm leading-6 text-fg/60'>{step.text}</p>
              </Card>
            </li>
          ))}
        </ol>
      </section>

      <section className='mx-auto max-w-7xl px-4 pb-20 md:px-6'>
        <SectionHeading
          eyebrow='How it helps'
          title='What hiring teams get from SDD'
          description='The same spec that keeps the code honest also makes hiring decisions easier to trust.'
        />
        <div className='stagger grid gap-4 md:grid-cols-2 xl:grid-cols-3'>
          {benefits.map((benefit) => (
            <Card key={benefit.title} interactive className='group h-full'>
              <IconTile icon={benefit.icon} />
              <h3 className='mt-4 text-lg font-semibold text-fg'>{benefit.title}</h3>
              <p className='mt-2 text-sm leading-6 text-fg/60'>{benefit.text}</p>
            </Card>
          ))}
        </div>
      </section>

      <section className='mx-auto max-w-7xl px-4 pb-24 md:px-6'>
        <Card className='relative overflow-hidden p-8 md:p-10'>
          <div className='absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(123,170,247,0.18),transparent_40%),radial-gradient(circle_at_bottom_right,rgba(142,230,168,0.18),transparent_40%)]' />
          <div className='relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between'>
            <div className='max-w-2xl'>
              <h2 className='text-3xl font-semibold text-fg'>See SDD run a hiring workflow</h2>
              <p className='mt-3 text-base leading-7 text-fg/65'>
                Create a job, apply with a resume, and watch each agent apply the specs on the live workflow graph.
              </p>
            </div>
            <div className='flex flex-wrap gap-3'>
              <Link href='/login'>
                <Button className='px-6 py-3 text-base'>
                  Open dashboard <ArrowRight className='ml-2 h-4 w-4 transition-transform duration-300 ease-out-expo group-hover:translate-x-1' />
                </Button>
              </Link>
              <Link href='/#faq'>
                <Button variant='secondary' className='px-6 py-3 text-base'>Read the FAQ</Button>
              </Link>
            </div>
          </div>
        </Card>
      </section>
    </main>
  );
}
