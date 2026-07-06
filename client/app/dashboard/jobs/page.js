'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { apiFetch } from '@/lib/api';
import useAppStore from '@/store/useAppStore';
import { Badge, Button, Card, SectionHeading } from '@/components/ui';

export default function JobsPage() {
  const token = useAppStore((state) => state.token);
  const jobs = useAppStore((state) => state.jobs);
  const setJobs = useAppStore((state) => state.setJobs);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    apiFetch('/jobs', { token })
      .then((data) => {
        if (mounted) setJobs(data.jobs || []);
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });
    return () => {
      mounted = false;
    };
  }, [setJobs, token]);

  return (
    <div className='space-y-6'>
      <SectionHeading
        eyebrow='Jobs'
        title='Manage hiring specs'
        description='Create, review, and expose jobs to the public candidate application flow.'
        action={<Link href='/dashboard/jobs/create'><Button>Create job</Button></Link>}
      />

      <div className='grid gap-4'>
        {loading ? <Card>Loading jobs...</Card> : null}
        {jobs.map((job) => (
          <Card key={job.id} className='flex flex-col gap-4 md:flex-row md:items-center md:justify-between'>
            <div>
              <div className='flex flex-wrap items-center gap-2'>
                <h3 className='text-xl font-semibold text-white'>{job.title}</h3>
                <Badge tone='info'>{job.workflow_spec_id || 'default workflow'}</Badge>
              </div>
              <p className='mt-2 max-w-3xl text-sm leading-6 text-white/60'>{job.description}</p>
              <div className='mt-3 text-sm text-white/45'>Required: {job.required_skills?.join(', ')}</div>
              <div className='text-sm text-white/45'>Preferred: {job.preferred_skills?.join(', ') || 'None'}</div>
            </div>
            <div className='flex flex-wrap gap-2'>
              <Link href={`/jobs/${job.id}`}><Button variant='secondary'>Public page</Button></Link>
            </div>
          </Card>
        ))}
        {!loading && !jobs.length ? <Card>No jobs yet. Create the first role.</Card> : null}
      </div>
    </div>
  );
}
