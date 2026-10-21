'use client';

import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Briefcase, CheckCircle2, Users } from 'lucide-react';
import { useDashboardData } from '@/lib/useDashboardData';
import { humanize, formatDate, statusTone } from '@/lib/utils';
import { Alert, Avatar, Badge, Button, Card, ScoreMeter, SectionHeading, Skeleton, StatCard } from '@/components/ui';

export default function DashboardPage() {
  const { jobs, candidates, workflows, loading, error } = useDashboardData();
  const firstLoad = loading && !jobs.length && !candidates.length;

  const jobTitles = Object.fromEntries(jobs.map((job) => [job.id, job.title]));
  const candidatesById = Object.fromEntries(candidates.map((candidate) => [candidate.id, candidate]));
  const applicantsByJob = candidates.reduce((counts, candidate) => ({ ...counts, [candidate.job_id]: (counts[candidate.job_id] || 0) + 1 }), {});

  const awaitingApproval = workflows.filter((workflow) => workflow.status === 'waiting_approval');
  const activeWorkflows = workflows.filter((workflow) => workflow.status === 'running' || workflow.status === 'waiting_approval').length;
  const completedWorkflows = workflows.filter((workflow) => workflow.status === 'completed').length;
  const rejectedWorkflows = workflows.filter((workflow) => workflow.status === 'rejected').length;
  // Matches the "Shortlisted" filter on the Candidates page that this card links to.
  const shortlistedCandidates = candidates.filter((candidate) => candidate.status === 'shortlisted').length;
  const recentCandidates = [...candidates].sort((a, b) => (b.created_at || '').localeCompare(a.created_at || '')).slice(0, 5);

  return (
    <div className='space-y-6'>
      <SectionHeading
        eyebrow='Dashboard'
        title='Recruitment command center'
        description='Monitor jobs, candidates, workflow execution, and approval checkpoints from one place.'
        action={<Link href='/dashboard/jobs/create'><Button>Create a job</Button></Link>}
      />

      {error ? <Alert>{error}</Alert> : null}

      <div className='stagger grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4'>
        <StatCard label='Jobs' value={firstLoad ? null : jobs.length} hint='Open roles' href='/dashboard/jobs' />
        <StatCard label='Candidates' value={firstLoad ? null : candidates.length} hint='Applications' href='/dashboard/candidates' />
        <StatCard label='Workflows' value={firstLoad ? null : activeWorkflows} hint='In progress' tone='warn' href='/dashboard/workflows' />
        <StatCard label='Shortlisted' value={firstLoad ? null : shortlistedCandidates} hint='Met the minimum score' tone='success' href='/dashboard/candidates?status=shortlisted' />
      </div>

      {/* The two cards mirror each other (header, up to four rows, footer pinned to the bottom)
          so they stay the same height side by side. */}
      <div className='grid grid-cols-1 gap-6 xl:grid-cols-2'>
        <Card className='flex flex-col'>
          <div className='flex items-center justify-between gap-3'>
            <div>
              <p className='text-xs uppercase tracking-[0.25em] text-fg/45'>Recent jobs</p>
              <h2 className='mt-2 text-2xl font-semibold'>Open roles</h2>
            </div>
            <Link href='/dashboard/jobs'><Button variant='secondary'>View all</Button></Link>
          </div>
          <div className='stagger mt-5 flex flex-1 flex-col gap-3'>
            {jobs.slice(0, 4).map((job) => (
              <Link
                key={job.id}
                href={`/jobs/${job.id}`}
                title='Open the public job page'
                className='group flex items-center gap-3 rounded-2xl border border-fg/10 bg-fg/5 px-4 py-3 transition-[transform,background-color,border-color] duration-300 ease-out-expo hover:-translate-y-0.5 hover:border-fg/20 hover:bg-fg/[0.08]'
              >
                <span className='flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-fg/10 bg-fg/5 text-sky-600 dark:text-sky-300'>
                  <Briefcase className='h-4 w-4' />
                </span>
                <div className='min-w-0 flex-1'>
                  <div className='truncate font-medium text-fg'>{job.title}</div>
                  <div className='truncate text-sm text-fg/50'>{job.min_experience || 0}+ yrs · {job.required_skills?.join(', ')}</div>
                </div>
                <span className='inline-flex shrink-0 items-center gap-1.5 text-sm text-fg/60' title={`${applicantsByJob[job.id] || 0} applicants`}>
                  <Users className='h-4 w-4 text-fg/40' />
                  <span className='tabular-nums'>{applicantsByJob[job.id] || 0}</span>
                </span>
                <ArrowUpRight className='h-4 w-4 shrink-0 text-fg/40 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-fg' />
              </Link>
            ))}
            {firstLoad ? <Skeleton className='h-16 w-full rounded-2xl' /> : null}
            {!firstLoad && !jobs.length ? (
              <div className='flex flex-1 items-center justify-center rounded-2xl border border-dashed border-fg/10 px-4 py-10 text-center text-fg/45'>No jobs created yet.</div>
            ) : null}
          </div>
          <p className='mt-auto pt-4 text-sm text-fg/50'>
            {candidates.length} applicants across {jobs.length} open roles
          </p>
        </Card>

        <Card className='flex flex-col'>
          <div className='flex items-center justify-between gap-3'>
            <div>
              <p className='text-xs uppercase tracking-[0.25em] text-fg/45'>Human in the loop</p>
              <h2 className='mt-2 text-2xl font-semibold'>Needs your approval</h2>
            </div>
            {awaitingApproval.length ? <Badge tone='warn'>{awaitingApproval.length} waiting</Badge> : null}
          </div>
          <div className='stagger mt-5 flex flex-1 flex-col gap-3'>
            {awaitingApproval.slice(0, 4).map((workflow) => {
              const candidate = candidatesById[workflow.candidate_id];
              return (
                <Link
                  key={workflow.id}
                  href={`/dashboard/workflows?id=${workflow.id}`}
                  className='group flex items-center gap-3 rounded-2xl border border-fg/10 bg-fg/5 px-4 py-3 transition-[transform,background-color,border-color] duration-300 ease-out-expo hover:-translate-y-0.5 hover:border-fg/20 hover:bg-fg/[0.08]'
                >
                  <Avatar name={candidate?.name} className='h-9 w-9 text-xs' />
                  <div className='min-w-0 flex-1'>
                    <div className='truncate font-medium text-fg'>{candidate?.name || 'Candidate'}</div>
                    <div className='truncate text-sm text-fg/50'>Score {candidate?.match_score ?? 0} · {jobTitles[workflow.job_id]}</div>
                  </div>
                  <Badge tone={statusTone(candidate?.status)}>{humanize(candidate?.status)}</Badge>
                  <ArrowRight className='h-4 w-4 shrink-0 text-fg/40 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-fg' />
                </Link>
              );
            })}
            {!firstLoad && !awaitingApproval.length ? (
              <div className='flex flex-1 items-center justify-center gap-2 rounded-2xl border border-dashed border-fg/10 px-4 py-10 text-fg/50'>
                <CheckCircle2 className='h-4 w-4 text-emerald-600 dark:text-emerald-300' /> All caught up. Nothing is waiting for you.
              </div>
            ) : null}
          </div>
          <div className='mt-auto flex flex-wrap items-center justify-between gap-2 pt-4 text-sm text-fg/50'>
            <span>{completedWorkflows} completed · {rejectedWorkflows} rejected · {workflows.length} workflows in total</span>
            {awaitingApproval.length > 4 ? (
              <Link href='/dashboard/workflows' className='rounded-lg font-medium text-sky-700 hover:text-sky-900 dark:text-sky-300 dark:hover:text-sky-100'>
                View all {awaitingApproval.length}
              </Link>
            ) : null}
          </div>
        </Card>
      </div>

      <Card>
        <div className='flex items-center justify-between gap-3'>
          <div>
            <p className='text-xs uppercase tracking-[0.25em] text-fg/45'>Latest applications</p>
            <h2 className='mt-2 text-2xl font-semibold'>Recent applicants</h2>
          </div>
          <Link href='/dashboard/candidates'><Button variant='secondary'>All candidates</Button></Link>
        </div>
        {/* Fixed column template shared by the header and every row so the columns line up. */}
        <div className='mt-5 hidden grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_minmax(0,1fr)_8.5rem] gap-4 border-b border-fg/10 pb-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-fg/45 md:grid'>
          <span>Candidate</span>
          <span>Role</span>
          <span>Match score</span>
          <span className='text-right'>Status</span>
        </div>
        <div className='stagger mt-2 divide-y divide-fg/10 md:mt-0'>
          {recentCandidates.map((candidate) => (
            <div key={candidate.id} className='grid grid-cols-1 items-center gap-2 py-3 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_minmax(0,1fr)_8.5rem] md:gap-4'>
              <div className='flex min-w-0 items-center gap-3'>
                <Avatar name={candidate.name} className='h-9 w-9 text-xs' />
                <div className='min-w-0'>
                  <div className='truncate font-medium text-fg'>{candidate.name}</div>
                  <div className='truncate text-sm text-fg/50'>{candidate.email}</div>
                </div>
              </div>
              <div className='min-w-0 text-sm'>
                <div className='truncate text-fg/75'>{jobTitles[candidate.job_id] || 'Unknown role'}</div>
                <div className='text-xs text-fg/45'>Applied {formatDate(candidate.created_at)}</div>
              </div>
              <ScoreMeter value={candidate.match_score} />
              <div className='md:text-right'>
                <Badge tone={statusTone(candidate.status)}>{humanize(candidate.status)}</Badge>
              </div>
            </div>
          ))}
          {firstLoad ? <Skeleton className='h-14 w-full' /> : null}
          {!firstLoad && !candidates.length ? <div className='py-10 text-center text-fg/45'>No applications yet.</div> : null}
        </div>
      </Card>
    </div>
  );
}
