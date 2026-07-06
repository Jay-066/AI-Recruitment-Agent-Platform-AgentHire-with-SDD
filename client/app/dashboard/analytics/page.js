'use client';

import { useEffect, useMemo, useState } from 'react';
import { apiFetch } from '@/lib/api';
import useAppStore from '@/store/useAppStore';
import { Card, SectionHeading, StatCard } from '@/components/ui';

export default function AnalyticsPage() {
  const token = useAppStore((state) => state.token);
  const [stats, setStats] = useState({ jobs: [], candidates: [], workflows: [] });

  useEffect(() => {
    let mounted = true;
    Promise.all([
      apiFetch('/jobs', { token }),
      apiFetch('/candidates', { token }),
      apiFetch('/workflow', { token })
    ]).then(([jobs, candidates, workflows]) => {
      if (mounted) {
        setStats({ jobs: jobs.jobs || [], candidates: candidates.candidates || [], workflows: workflows.workflows || [] });
      }
    });
    return () => {
      mounted = false;
    };
  }, [token]);

  const metrics = useMemo(() => {
    const shortlisted = stats.candidates.filter((candidate) => candidate.status === 'shortlisted' || candidate.status === 'completed').length;
    const completed = stats.workflows.filter((workflow) => workflow.status === 'completed').length;
    const approvals = stats.workflows.filter((workflow) => workflow.status === 'waiting_approval').length;
    const completionRate = stats.workflows.length ? Math.round((completed / stats.workflows.length) * 100) : 0;
    return { shortlisted, completed, approvals, completionRate };
  }, [stats]);

  return (
    <div className='space-y-6'>
      <SectionHeading
        eyebrow='Analytics'
        title='Operational performance'
        description='Track shortlist rates, workflow throughput, and approval bottlenecks.'
      />

      <div className='grid gap-4 md:grid-cols-4'>
        <StatCard label='Completion rate' value={`${metrics.completionRate}%`} hint='Workflow success' tone='success' />
        <StatCard label='Shortlisted' value={metrics.shortlisted} hint='AI recommended' tone='info' />
        <StatCard label='Awaiting approval' value={metrics.approvals} hint='Recruiter review' tone='warn' />
        <StatCard label='Completed workflows' value={metrics.completed} hint='Closed loop' />
      </div>

      <Card>
        <div className='grid gap-4 md:grid-cols-3'>
          <div>
            <div className='text-xs uppercase tracking-[0.25em] text-white/45'>Jobs</div>
            <div className='mt-2 text-4xl font-semibold'>{stats.jobs.length}</div>
          </div>
          <div>
            <div className='text-xs uppercase tracking-[0.25em] text-white/45'>Candidates</div>
            <div className='mt-2 text-4xl font-semibold'>{stats.candidates.length}</div>
          </div>
          <div>
            <div className='text-xs uppercase tracking-[0.25em] text-white/45'>Workflow volume</div>
            <div className='mt-2 text-4xl font-semibold'>{stats.workflows.length}</div>
          </div>
        </div>
      </Card>
    </div>
  );
}
