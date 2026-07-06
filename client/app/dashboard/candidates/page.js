'use client';

import { useEffect, useState } from 'react';
import { apiFetch } from '@/lib/api';
import useAppStore from '@/store/useAppStore';
import { Badge, Card, SectionHeading } from '@/components/ui';

export default function CandidatesPage() {
  const token = useAppStore((state) => state.token);
  const candidates = useAppStore((state) => state.candidates);
  const setCandidates = useAppStore((state) => state.setCandidates);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    apiFetch('/candidates', { token })
      .then((data) => {
        if (mounted) setCandidates(data.candidates || []);
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });
    return () => {
      mounted = false;
    };
  }, [setCandidates, token]);

  return (
    <div className='space-y-6'>
      <SectionHeading
        eyebrow='Candidates'
        title='Application intake'
        description='Review parsed resumes, match scores, and current candidate workflow states.'
      />
      <div className='grid gap-4'>
        {loading ? <Card>Loading candidates...</Card> : null}
        {candidates.map((candidate) => (
          <Card key={candidate.id} className='space-y-3'>
            <div className='flex flex-wrap items-center justify-between gap-3'>
              <div>
                <h3 className='text-xl font-semibold text-white'>{candidate.name}</h3>
                <p className='text-sm text-white/55'>{candidate.email}</p>
              </div>
              <Badge tone={candidate.status === 'rejected' ? 'danger' : candidate.status === 'shortlisted' ? 'success' : 'info'}>
                {candidate.status}
              </Badge>
            </div>
            <div className='text-sm text-white/55'>Match score: {candidate.match_score ?? 0}</div>
            <div className='text-sm text-white/45'>Resume: {candidate.resume_url}</div>
          </Card>
        ))}
        {!loading && !candidates.length ? <Card>No candidates yet.</Card> : null}
      </div>
    </div>
  );
}
