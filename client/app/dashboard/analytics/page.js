'use client';

import { useState } from 'react';
import { CheckCircle2, Loader, PauseCircle, Star, XCircle } from 'lucide-react';
import { useDashboardData } from '@/lib/useDashboardData';
import { cn } from '@/lib/utils';
import { Card, ScoreMeter, SectionHeading, StatCard } from '@/components/ui';

// Status fills validated for both themes (light and dark card surfaces) with the dataviz
// palette checker: lightness band, chroma, CVD separation, and 3:1 contrast all pass.
const outcomes = [
  { key: 'completed', label: 'Completed', description: 'Approved; interview plan and email generated', icon: CheckCircle2, fill: 'bg-emerald-600', ink: 'text-white' },
  { key: 'shortlisted', label: 'Shortlisted', description: 'Met the minimum score; awaiting approval', icon: Star, fill: 'bg-sky-600', ink: 'text-white' },
  { key: 'on_hold', label: 'On hold', description: 'Just below the minimum; awaiting approval', icon: PauseCircle, fill: 'bg-amber-600', ink: 'text-slate-950' },
  { key: 'rejected', label: 'Rejected', description: 'Low match score or declined by a recruiter', icon: XCircle, fill: 'bg-rose-600', ink: 'text-white' },
  { key: 'in_progress', label: 'In progress', description: 'Agents are still processing the application', icon: Loader, fill: 'bg-fg/30', ink: 'text-fg' }
];

function outcomeKey(status) {
  return outcomes.some((outcome) => outcome.key === status) ? status : 'in_progress';
}

const percent = (count, total) => (total ? Math.round((count / total) * 100) : 0);

function OutcomeBar({ segments, total }) {
  const [active, setActive] = useState(null);
  const visible = segments.filter((segment) => segment.count > 0);

  return (
    <div className='flex h-6 gap-[2px]'>
      {visible.map((segment, index) => {
        const share = segment.count / total;
        return (
          <div
            key={segment.key}
            tabIndex={0}
            aria-label={`${segment.label}: ${segment.count} of ${total} candidates (${percent(segment.count, total)}%)`}
            onPointerEnter={() => setActive(segment.key)}
            onPointerLeave={() => setActive(null)}
            onFocus={() => setActive(segment.key)}
            onBlur={() => setActive(null)}
            className={cn(
              'relative flex h-full min-w-[6px] items-center justify-center outline-none transition-[filter] duration-200 hover:brightness-110 focus-visible:brightness-110 focus-visible:ring-2 focus-visible:ring-accent2/80',
              segment.fill,
              index === visible.length - 1 && 'rounded-r-[4px]'
            )}
            style={{ flexGrow: segment.count, flexBasis: 0 }}
          >
            {share >= 0.08 ? <span className={cn('text-xs font-semibold tabular-nums', segment.ink)}>{segment.count}</span> : null}
            {active === segment.key ? (
              <div role='tooltip' className='pointer-events-none absolute bottom-full left-1/2 z-10 mb-2 -translate-x-1/2 animate-fadeIn whitespace-nowrap rounded-xl border border-fg/10 bg-panel px-3 py-2 shadow-lift'>
                <div className='flex items-center gap-2'>
                  <span className={cn('h-0.5 w-3 rounded-full', segment.fill)} />
                  <span className='text-sm font-semibold text-fg'>
                    {segment.count} {segment.count === 1 ? 'candidate' : 'candidates'} · {percent(segment.count, total)}%
                  </span>
                </div>
                <div className='mt-0.5 text-xs text-fg/55'>{segment.label}</div>
              </div>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}

export default function AnalyticsPage() {
  const { jobs, candidates, workflows, loading } = useDashboardData();
  const firstLoad = loading && !candidates.length;

  const counts = candidates.reduce((totals, candidate) => {
    const key = outcomeKey(candidate.status);
    return { ...totals, [key]: (totals[key] || 0) + 1 };
  }, {});
  const segments = outcomes.map((outcome) => ({ ...outcome, count: counts[outcome.key] || 0 }));

  const completed = workflows.filter((workflow) => workflow.status === 'completed').length;
  const awaiting = workflows.filter((workflow) => workflow.status === 'waiting_approval').length;
  const advanced = (counts.completed || 0) + (counts.shortlisted || 0);
  const scores = candidates.map((candidate) => candidate.match_score ?? 0);
  const averageScore = scores.length ? Math.round(scores.reduce((sum, score) => sum + score, 0) / scores.length) : 0;

  const roles = jobs.map((job) => {
    const applicants = candidates.filter((candidate) => candidate.job_id === job.id);
    const roleScores = applicants.map((candidate) => candidate.match_score ?? 0);
    return {
      id: job.id,
      title: job.title,
      applicants: applicants.length,
      averageScore: roleScores.length ? Math.round(roleScores.reduce((sum, score) => sum + score, 0) / roleScores.length) : 0,
      approved: applicants.filter((candidate) => candidate.status === 'completed').length,
      awaiting: applicants.filter((candidate) => ['shortlisted', 'on_hold'].includes(candidate.status)).length,
      rejected: applicants.filter((candidate) => candidate.status === 'rejected').length
    };
  });

  return (
    <div className='space-y-6'>
      <SectionHeading
        eyebrow='Analytics'
        title='Operational performance'
        description='Track shortlist rates, workflow throughput, and approval bottlenecks.'
      />

      <div className='stagger grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4'>
        <StatCard label='Completion rate' value={firstLoad ? null : `${percent(completed, workflows.length)}%`} hint={`${completed} of ${workflows.length} workflows`} tone='success' />
        <StatCard label='Shortlist rate' value={firstLoad ? null : `${percent(advanced, candidates.length)}%`} hint='Met the minimum score' tone='info' />
        <StatCard label='Awaiting approval' value={firstLoad ? null : awaiting} hint='Recruiter review' tone='warn' />
        <StatCard label='Avg match score' value={firstLoad ? null : averageScore} hint='Out of 100' />
      </div>

      <Card>
        <p className='text-xs uppercase tracking-[0.25em] text-fg/45'>Candidate outcomes</p>
        <h2 className='mt-2 text-2xl font-semibold'>Where every application stands</h2>
        <p className='mt-1 text-sm text-fg/55'>{candidates.length} candidates across {jobs.length} roles.</p>
        {candidates.length ? (
          <div className='mt-6'>
            <OutcomeBar segments={segments} total={candidates.length} />
            <ul className='mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4'>
              {segments.filter((segment) => segment.count > 0).map((segment) => {
                const Icon = segment.icon;
                return (
                  <li key={segment.key} className='rounded-2xl border border-fg/10 bg-fg/[0.03] p-4'>
                    <div className='flex items-center gap-2'>
                      <span className={cn('h-3 w-3 shrink-0 rounded-[3px]', segment.fill)} />
                      <Icon className='h-4 w-4 text-fg/55' />
                      <span className='text-sm font-medium text-fg'>{segment.label}</span>
                    </div>
                    <div className='mt-2 flex items-baseline gap-2'>
                      <span className='text-2xl font-semibold text-fg'>{segment.count}</span>
                      <span className='text-sm text-fg/50'>{percent(segment.count, candidates.length)}%</span>
                    </div>
                    <p className='mt-1 text-xs leading-5 text-fg/55'>{segment.description}</p>
                  </li>
                );
              })}
            </ul>
          </div>
        ) : (
          <p className='mt-6 rounded-2xl border border-dashed border-fg/10 px-4 py-10 text-center text-fg/45'>No applications yet.</p>
        )}
      </Card>

      <Card>
        <p className='text-xs uppercase tracking-[0.25em] text-fg/45'>By role</p>
        <h2 className='mt-2 text-2xl font-semibold'>Pipeline per job</h2>
        <div className='mt-5 overflow-x-auto'>
          <table className='w-full min-w-[640px] text-sm'>
            <thead>
              <tr className='text-left text-[11px] uppercase tracking-[0.2em] text-fg/45'>
                <th className='pb-3 pr-4 font-semibold'>Role</th>
                <th className='pb-3 pr-4 text-right font-semibold'>Applicants</th>
                <th className='w-56 pb-3 pr-4 font-semibold'>Avg match score</th>
                <th className='pb-3 pr-4 text-right font-semibold'>Approved</th>
                <th className='pb-3 pr-4 text-right font-semibold'>Awaiting</th>
                <th className='pb-3 text-right font-semibold'>Rejected</th>
              </tr>
            </thead>
            <tbody className='divide-y divide-fg/10 tabular-nums'>
              {roles.map((role) => (
                <tr key={role.id} className='transition-colors hover:bg-fg/[0.03]'>
                  <td className='py-3 pr-4 font-medium text-fg'>{role.title}</td>
                  <td className='py-3 pr-4 text-right text-fg/80'>{role.applicants}</td>
                  <td className='py-3 pr-4'>{role.applicants ? <ScoreMeter value={role.averageScore} /> : <span className='text-fg/40'>–</span>}</td>
                  <td className='py-3 pr-4 text-right text-fg/80'>{role.approved}</td>
                  <td className='py-3 pr-4 text-right text-fg/80'>{role.awaiting}</td>
                  <td className='py-3 text-right text-fg/80'>{role.rejected}</td>
                </tr>
              ))}
              {!roles.length ? (
                <tr><td colSpan={6} className='py-8 text-center text-fg/45'>No jobs yet.</td></tr>
              ) : null}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
