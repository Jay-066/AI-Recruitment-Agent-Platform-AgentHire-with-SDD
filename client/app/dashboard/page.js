'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { apiFetch } from '@/lib/api';
import useAppStore from '@/store/useAppStore';
import { Badge, Button, Card, SectionHeading, StatCard } from '@/components/ui';

export default function DashboardPage() {
  const token = useAppStore((state) => state.token);
  const setJobs = useAppStore((state) => state.setJobs);
  const setCandidates = useAppStore((state) => state.setCandidates);
  const setWorkflows = useAppStore((state) => state.setWorkflows);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const jobs = useAppStore((state) => state.jobs);
  const candidates = useAppStore((state) => state.candidates);
  const workflows = useAppStore((state) => state.workflows);

  useEffect(() => {
    let mounted = true;
    async function load() {
      try {
        const [jobData, candidateData, workflowData] = await Promise.all([
          apiFetch('/jobs', { token }),
          apiFetch('/candidates', { token }),
          apiFetch('/workflow', { token })
        ]);
        if (!mounted) return;
        setJobs(jobData.jobs || []);
        setCandidates(candidateData.candidates || []);
        setWorkflows(workflowData.workflows || []);
      } catch (requestError) {
        if (mounted) setError(requestError.message);
      } finally {
        if (mounted) setLoading(false);
      }
    }
    load();
    return () => {
      mounted = false;
    };
  }, [setCandidates, setJobs, setWorkflows, token]);

  const activeWorkflows = workflows.filter((workflow) => workflow.status === 'running' || workflow.status === 'waiting_approval').length;
  const completedWorkflows = workflows.filter((workflow) => workflow.status === 'completed').length;
  const shortlistedCandidates = candidates.filter((candidate) => ['shortlisted', 'completed'].includes(candidate.status)).length;

  return (
    <div className='space-y-6'>
      <SectionHeading
        eyebrow='Dashboard'
        title='Recruitment command center'
        description='Monitor jobs, candidates, workflow execution, and approval checkpoints from one place.'
        action={<Link href='/dashboard/jobs/create'><Button>Create a job</Button></Link>}
      />

      {error ? <div className='rounded-2xl border border-rose-400/20 bg-rose-400/10 px-4 py-3 text-sm text-rose-100'>{error}</div> : null}

      <div className='grid gap-4 md:grid-cols-4'>
        <StatCard label='Jobs' value={loading ? '...' : jobs.length} hint='Active specs' />
        <StatCard label='Candidates' value={loading ? '...' : candidates.length} hint='Applications' />
        <StatCard label='Running workflows' value={loading ? '...' : activeWorkflows} hint='Awaiting progress' tone='warn' />
        <StatCard label='Shortlisted' value={loading ? '...' : shortlistedCandidates} hint='AI recommended' tone='success' />
      </div>

      <div className='grid gap-6 xl:grid-cols-[1.1fr_0.9fr]'>
        <Card>
          <div className='flex items-center justify-between gap-3'>
            <div>
              <p className='text-xs uppercase tracking-[0.25em] text-white/45'>Recent jobs</p>
              <h2 className='mt-2 text-2xl font-semibold'>Open roles</h2>
            </div>
            <Link href='/dashboard/jobs'><Button variant='secondary'>View all</Button></Link>
          </div>
          <div className='mt-5 space-y-3'>
            {(jobs.slice(0, 4)).map((job) => (
              <div key={job.id} className='flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3'>
                <div>
                  <div className='font-medium text-white'>{job.title}</div>
                  <div className='mt-1 text-sm text-white/50'>{job.required_skills?.join(', ')}</div>
                </div>
                <div className='flex items-center gap-2'>
                  <Badge tone='info'>{job.min_experience || 0}+ years</Badge>
                  <Link href={`/jobs/${job.id}`}><Button variant='secondary'>Public page</Button></Link>
                </div>
              </div>
            ))}
            {!jobs.length ? <div className='rounded-2xl border border-dashed border-white/10 px-4 py-10 text-center text-white/45'>No jobs created yet.</div> : null}
          </div>
        </Card>

        <Card>
          <div>
            <p className='text-xs uppercase tracking-[0.25em] text-white/45'>Workflow health</p>
            <h2 className='mt-2 text-2xl font-semibold'>Execution summary</h2>
          </div>
          <div className='mt-5 grid gap-3'>
            <div className='rounded-2xl border border-white/10 bg-white/5 px-4 py-3'>Completed workflows: <span className='font-semibold text-white'>{completedWorkflows}</span></div>
            <div className='rounded-2xl border border-white/10 bg-white/5 px-4 py-3'>Approval checkpoints: <span className='font-semibold text-white'>{workflows.filter((workflow) => workflow.status === 'waiting_approval').length}</span></div>
            <div className='rounded-2xl border border-white/10 bg-white/5 px-4 py-3'>Latest candidate statuses: <span className='font-semibold text-white'>{candidates.slice(0, 5).map((candidate) => candidate.status).join(', ') || 'none'}</span></div>
          </div>
        </Card>
      </div>
    </div>
  );
}
