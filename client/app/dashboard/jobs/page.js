'use client';

import Link from 'next/link';
import { useId, useState } from 'react';
import { ArrowUpRight, Briefcase, Check, ChevronDown, Copy, Megaphone } from 'lucide-react';
import { useDashboardData } from '@/lib/useDashboardData';
import { cn, formatDate } from '@/lib/utils';
import { Badge, Button, Card, SectionHeading, SkeletonCard } from '@/components/ui';

function Stat({ label, value }) {
  return (
    <div className='w-20 text-center'>
      <div className='text-xl font-semibold tabular-nums text-fg'>{value}</div>
      <div className='mt-0.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-fg/45'>{label}</div>
    </div>
  );
}

function DetailBlock({ title, children }) {
  return (
    <div>
      <p className='text-xs font-semibold uppercase tracking-[0.2em] text-fg/45'>{title}</p>
      <div className='mt-2'>{children}</div>
    </div>
  );
}

function CopyLinkButton({ jobId }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(`${window.location.origin}/jobs/${jobId}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (_error) {
      setCopied(false);
    }
  }

  return (
    <Button type='button' variant='secondary' onClick={copy}>
      {copied ? <Check className='mr-2 h-4 w-4' /> : <Copy className='mr-2 h-4 w-4' />}
      {copied ? 'Link copied' : 'Copy job link'}
    </Button>
  );
}

// Collapsed: the facts a recruiter scans for. Expanded: the full job description and actions.
function JobCard({ job, stats }) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const facts = [job.location, job.work_mode, job.employment_type, job.compensation].filter(Boolean);

  return (
    <Card interactive={!open} className={cn('!p-0', open && 'border-fg/20')}>
      <button
        type='button'
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((value) => !value)}
        className='group flex w-full items-center gap-4 rounded-[28px] p-5 text-left md:p-6'
      >
        <span className='flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-fg/10 bg-fg/5 text-sky-600 dark:text-sky-300'>
          <Briefcase className='h-5 w-5' />
        </span>
        <div className='min-w-0 flex-1'>
          <div className='flex flex-wrap items-center gap-2'>
            <h3 className='truncate text-lg font-semibold text-fg'>{job.title}</h3>
            <Badge tone='info'>{job.min_experience || 0}+ years</Badge>
          </div>
          <p className='mt-1 truncate text-sm text-fg/55'>{facts.length ? facts.join(' · ') : 'Location and work mode not set'}</p>
        </div>
        <div className='hidden shrink-0 items-center divide-x divide-fg/10 md:flex'>
          <Stat label='Applicants' value={stats.applicants} />
          <Stat label='Avg score' value={stats.averageScore} />
          <Stat label='Advanced' value={stats.advanced} />
        </div>
        <ChevronDown className={cn('h-5 w-5 shrink-0 text-fg/40 transition-transform duration-300 ease-out-expo group-hover:text-fg', open && 'rotate-180')} />
      </button>

      <div
        id={panelId}
        role='region'
        aria-label={`${job.title} details`}
        inert={!open}
        className={cn('grid transition-[grid-template-rows,opacity] duration-500 ease-out-expo', open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0')}
      >
        <div className='overflow-hidden'>
          <div className='space-y-5 border-t border-fg/10 px-5 pb-6 pt-5 md:px-6'>
            <div className='flex justify-around rounded-2xl border border-fg/10 bg-fg/[0.03] py-3 md:hidden'>
              <Stat label='Applicants' value={stats.applicants} />
              <Stat label='Avg score' value={stats.averageScore} />
              <Stat label='Advanced' value={stats.advanced} />
            </div>

            <DetailBlock title='About the role'>
              <p className='max-w-3xl text-sm leading-6 text-fg/70'>{job.description}</p>
            </DetailBlock>

            <div className='grid grid-cols-1 gap-5 md:grid-cols-2'>
              <DetailBlock title='Required skills'>
                <div className='flex flex-wrap gap-2'>
                  {(job.required_skills || []).map((skill) => <Badge key={skill} tone='info'>{skill}</Badge>)}
                </div>
              </DetailBlock>
              <DetailBlock title='Preferred skills'>
                <div className='flex flex-wrap gap-2'>
                  {job.preferred_skills?.length ? job.preferred_skills.map((skill) => <Badge key={skill}>{skill}</Badge>) : <span className='text-sm text-fg/45'>None</span>}
                </div>
              </DetailBlock>
            </div>

            {job.responsibilities?.length || job.benefits?.length ? (
              <div className='grid grid-cols-1 gap-5 md:grid-cols-2'>
                {job.responsibilities?.length ? (
                  <DetailBlock title='Responsibilities'>
                    <ul className='list-disc space-y-1 pl-5 text-sm leading-6 text-fg/70 marker:text-fg/30'>
                      {job.responsibilities.map((item) => <li key={item}>{item}</li>)}
                    </ul>
                  </DetailBlock>
                ) : null}
                {job.benefits?.length ? (
                  <DetailBlock title='What you offer'>
                    <ul className='list-disc space-y-1 pl-5 text-sm leading-6 text-fg/70 marker:text-fg/30'>
                      {job.benefits.map((item) => <li key={item}>{item}</li>)}
                    </ul>
                  </DetailBlock>
                ) : null}
              </div>
            ) : null}

            <DetailBlock title='Where it is posted'>
              <div className='flex flex-wrap items-center gap-2'>
                <Badge tone='info'>Careers page</Badge>
                {(job.posted_on || []).map((channel) => (
                  <Badge key={channel}>
                    <Megaphone className='mr-1.5 h-3 w-3' />
                    {channel}
                  </Badge>
                ))}
                <span className='text-sm text-fg/45'>Posted {formatDate(job.created_at)}</span>
              </div>
            </DetailBlock>

            <div className='flex flex-wrap gap-3 border-t border-fg/10 pt-5'>
              <Link href={`/jobs/${job.id}`} className='rounded-2xl'>
                <Button>
                  Open public page <ArrowUpRight className='ml-2 h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5' />
                </Button>
              </Link>
              <CopyLinkButton jobId={job.id} />
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}

export default function JobsPage() {
  const { jobs, candidates, loading } = useDashboardData();
  const firstLoad = loading && !jobs.length;

  function statsFor(jobId) {
    const applicants = candidates.filter((candidate) => candidate.job_id === jobId);
    const scores = applicants.map((candidate) => candidate.match_score ?? 0);
    return {
      applicants: applicants.length,
      averageScore: scores.length ? Math.round(scores.reduce((sum, score) => sum + score, 0) / scores.length) : '–',
      advanced: applicants.filter((candidate) => ['shortlisted', 'completed'].includes(candidate.status)).length
    };
  }

  return (
    <div className='space-y-6'>
      <SectionHeading
        eyebrow='Jobs'
        title='Manage hiring specs'
        description='Create, review, and expose jobs to the public candidate application flow. Select a job to see its full description.'
        action={<Link href='/dashboard/jobs/create'><Button>Create job</Button></Link>}
      />

      <div className='stagger grid grid-cols-1 gap-4'>
        {firstLoad ? <><SkeletonCard /><SkeletonCard /></> : null}
        {jobs.map((job) => <JobCard key={job.id} job={job} stats={statsFor(job.id)} />)}
        {!firstLoad && !jobs.length ? <Card>No jobs yet. Create the first role.</Card> : null}
      </div>
    </div>
  );
}
