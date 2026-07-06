'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { apiFetch } from '@/lib/api';
import { ApplicationForm } from '@/features/candidates/ApplicationForm';
import { Card, SectionHeading } from '@/components/ui';

export default function ApplyPage() {
  const params = useParams();
  const [job, setJob] = useState(null);

  useEffect(() => {
    apiFetch(`/jobs/${params.jobId}`).then((data) => setJob(data.job));
  }, [params.jobId]);

  return (
    <main className='surface-grid px-4 py-12 md:px-6'>
      <div className='mx-auto grid max-w-6xl gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-start'>
        <div className='space-y-4'>
          <SectionHeading
            eyebrow='Candidate portal'
            title='Apply publicly without a login'
            description='Upload a resume and let the workflow engine start automatically.'
          />
          <Card>
            <p className='text-xs uppercase tracking-[0.25em] text-white/45'>Job</p>
            <h2 className='mt-2 text-2xl font-semibold text-white'>{job?.title || 'Loading job details'}</h2>
            <p className='mt-3 text-sm leading-6 text-white/60'>{job?.description}</p>
          </Card>
        </div>
        <ApplicationForm jobId={params.jobId} />
      </div>
    </main>
  );
}
