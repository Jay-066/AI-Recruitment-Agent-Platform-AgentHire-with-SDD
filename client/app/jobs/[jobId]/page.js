'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { apiFetch } from '@/lib/api';
import { Badge, Button, Card, SectionHeading } from '@/components/ui';

export default function JobDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const [job, setJob] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    apiFetch(`/jobs/${params.jobId}`)
      .then((data) => setJob(data.job))
      .catch((requestError) => setError(requestError.message));
  }, [params.jobId]);

  if (error) {
    return <main className='surface-grid px-4 py-12 text-white md:px-6'>
      <div className='mx-auto max-w-3xl rounded-[28px] border border-rose-400/20 bg-rose-400/10 p-6'>{error}</div>
    </main>;
  }

  return (
    <main className='surface-grid px-4 py-12 md:px-6'>
      <div className='mx-auto max-w-5xl space-y-6'>
        <SectionHeading
          eyebrow='Public job page'
          title={job?.title || 'Loading job'}
          description={job?.description || 'Fetching the live job specification.'}
          action={<Link href={`/jobs/${params.jobId}/apply`}><Button>Apply now</Button></Link>}
        />

        <div className='grid gap-4 md:grid-cols-2'>
          <Card>
            <p className='text-xs uppercase tracking-[0.25em] text-white/45'>Required skills</p>
            <div className='mt-3 flex flex-wrap gap-2'>
              {(job?.required_skills || []).map((skill) => <Badge key={skill} tone='info'>{skill}</Badge>)}
            </div>
          </Card>
          <Card>
            <p className='text-xs uppercase tracking-[0.25em] text-white/45'>Preferred skills</p>
            <div className='mt-3 flex flex-wrap gap-2'>
              {(job?.preferred_skills || []).map((skill) => <Badge key={skill} tone='success'>{skill}</Badge>)}
            </div>
          </Card>
        </div>

        <Card>
          <div className='flex flex-wrap items-center justify-between gap-3'>
            <div>
              <p className='text-xs uppercase tracking-[0.25em] text-white/45'>Experience requirement</p>
              <div className='mt-2 text-3xl font-semibold'>{job?.min_experience || 0}+ years</div>
            </div>
            <Button onClick={() => router.push(`/jobs/${params.jobId}/apply`)}>Go to apply page</Button>
          </div>
        </Card>
      </div>
    </main>
  );
}
