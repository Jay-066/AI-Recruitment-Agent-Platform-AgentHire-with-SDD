'use client';

import { useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { Briefcase, Check, GraduationCap, X } from 'lucide-react';
import { useDashboardData } from '@/lib/useDashboardData';
import { cn, formatDate, humanize, statusTone } from '@/lib/utils';
import { Avatar, Badge, Card, ScoreMeter, SectionHeading, SkeletonCard } from '@/components/ui';

const filters = [
  { value: 'all', label: 'All' },
  { value: 'shortlisted', label: 'Shortlisted' },
  { value: 'on_hold', label: 'On hold' },
  { value: 'completed', label: 'Completed' },
  { value: 'rejected', label: 'Rejected' }
];

export default function CandidatesPage() {
  const { jobs, candidates, loading } = useDashboardData();
  // Links such as the Overview "Shortlisted" card open this page pre-filtered via ?status=.
  const requestedStatus = useSearchParams().get('status');
  const [filter, setFilter] = useState(filters.some((option) => option.value === requestedStatus) ? requestedStatus : 'all');
  const firstLoad = loading && !candidates.length;

  const jobsById = Object.fromEntries(jobs.map((job) => [job.id, job]));
  const visible = filter === 'all' ? candidates : candidates.filter((candidate) => candidate.status === filter);
  const countFor = (value) => (value === 'all' ? candidates.length : candidates.filter((candidate) => candidate.status === value).length);

  return (
    <div className='space-y-6'>
      <SectionHeading
        eyebrow='Candidates'
        title='Application intake'
        description='Review parsed resumes, match scores, and current candidate workflow states.'
      />

      <div role='group' aria-label='Filter by status' className='flex flex-wrap gap-2'>
        {filters.map((option) => (
          <button
            key={option.value}
            type='button'
            aria-pressed={filter === option.value}
            onClick={() => setFilter(option.value)}
            className={cn(
              'inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-[background-color,border-color,color,transform] duration-300 ease-out-expo active:scale-95',
              filter === option.value ? 'border-fg bg-fg text-bg' : 'border-fg/10 bg-fg/5 text-fg/70 hover:border-fg/20 hover:text-fg'
            )}
          >
            {option.label}
            <span className={cn('rounded-full px-1.5 text-xs tabular-nums', filter === option.value ? 'bg-bg/20' : 'bg-fg/10')}>{countFor(option.value)}</span>
          </button>
        ))}
      </div>

      <div className='stagger grid grid-cols-1 gap-4 xl:grid-cols-2'>
        {firstLoad ? <><SkeletonCard /><SkeletonCard /></> : null}
        {visible.map((candidate) => {
          const job = jobsById[candidate.job_id];
          const parsed = candidate.parsed_resume_json || {};
          const skills = parsed.skills || [];
          const has = (skill) => skills.some((item) => item.toLowerCase() === skill.toLowerCase());
          const required = job?.required_skills || [];
          const missing = required.filter((skill) => !has(skill));

          return (
            <Card key={candidate.id} interactive className='flex flex-col gap-4'>
              <div className='flex items-start justify-between gap-3'>
                <div className='flex min-w-0 items-center gap-3'>
                  <Avatar name={candidate.name} />
                  <div className='min-w-0'>
                    <h3 className='truncate text-lg font-semibold text-fg'>{candidate.name}</h3>
                    <p className='truncate text-sm text-fg/55'>{candidate.email}</p>
                  </div>
                </div>
                <Badge tone={statusTone(candidate.status)}>{humanize(candidate.status)}</Badge>
              </div>

              <div className='flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-fg/60'>
                <span className='inline-flex items-center gap-1.5'><Briefcase className='h-4 w-4 text-fg/40' />{job?.title || 'Unknown role'}</span>
                <span>Applied {formatDate(candidate.created_at)}</span>
              </div>

              <div>
                <div className='mb-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-fg/45'>Match score</div>
                <ScoreMeter value={candidate.match_score} />
              </div>

              <div className='flex flex-wrap gap-2'>
                {skills.map((skill) => (
                  <Badge key={skill} tone={required.some((item) => item.toLowerCase() === skill.toLowerCase()) ? 'success' : 'neutral'}>
                    {required.some((item) => item.toLowerCase() === skill.toLowerCase()) ? <Check className='mr-1 h-3 w-3' /> : null}
                    {skill}
                  </Badge>
                ))}
                {!skills.length ? <span className='text-sm text-fg/45'>No skills parsed yet.</span> : null}
              </div>

              {missing.length ? (
                <div className='flex items-start gap-2 text-sm text-fg/65'>
                  <X className='mt-0.5 h-4 w-4 shrink-0 text-rose-600 dark:text-rose-300' />
                  <span>Missing required: {missing.join(', ')}</span>
                </div>
              ) : null}

              <div className='mt-auto flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-fg/10 pt-3 text-sm text-fg/55'>
                <span>{parsed.experience ?? 0} {parsed.experience === 1 ? 'year' : 'years'} of experience</span>
                {parsed.education ? (
                  <span className='inline-flex min-w-0 items-center gap-1.5'>
                    <GraduationCap className='h-4 w-4 shrink-0 text-fg/40' />
                    <span className='truncate'>{parsed.education}</span>
                  </span>
                ) : null}
              </div>
            </Card>
          );
        })}
        {!firstLoad && !visible.length ? (
          <Card className='xl:col-span-2'>{candidates.length ? 'No candidates with this status.' : 'No candidates yet.'}</Card>
        ) : null}
      </div>
    </div>
  );
}
