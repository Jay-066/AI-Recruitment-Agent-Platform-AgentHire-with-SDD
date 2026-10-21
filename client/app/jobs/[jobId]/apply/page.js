'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { apiFetch } from '@/lib/api';
import { ApplicationForm } from '@/features/candidates/ApplicationForm';
import { BackButton } from '@/components/BackButton';
import { Card, SectionHeading } from '@/components/ui';

export default function ApplyPage() {
  const params = useParams();
  const [job, setJob] = useState(null);

  useEffect(() => {
    apiFetch(`/jobs/${params.jobId}`).then((data) => setJob(data.job));
  }, [params.jobId]);

  const facts = [job?.location, job?.work_mode, job?.employment_type].filter(Boolean);

  return (
    <main className='px-4 py-10 md:px-6 md:py-12'>
      <div className='mx-auto max-w-6xl'>
        <BackButton href={`/jobs/${params.jobId}`} label='Back to job details' />
        <div className='mt-6 grid grid-cols-1 gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-start'>
          <div className='space-y-4'>
            <SectionHeading
              eyebrow='Candidate portal'
              title='Apply publicly without a login'
              description='Upload a resume and let the workflow engine start automatically.'
            />
            <Card>
              <p className='text-xs uppercase tracking-[0.25em] text-fg/45'>Job</p>
              <h2 className='mt-2 text-2xl font-semibold text-fg'>{job?.title || 'Loading job details'}</h2>
              {facts.length ? <p className='mt-1 text-sm text-fg/55'>{facts.join(' · ')}</p> : null}
              <p className='mt-3 text-sm leading-6 text-fg/60'>{job?.description}</p>
            </Card>
          </div>
          <ApplicationForm jobId={params.jobId} />
        </div>
      </div>
    </main>
  );
}
