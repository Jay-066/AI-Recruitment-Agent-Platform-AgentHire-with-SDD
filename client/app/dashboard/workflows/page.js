'use client';

import { useCallback, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { apiFetch } from '@/lib/api';
import { useDashboardData } from '@/lib/useDashboardData';
import useAppStore from '@/store/useAppStore';
import { cn, humanize, statusTone } from '@/lib/utils';
import { Alert, Avatar, Badge, Button, Card, SectionHeading, Skeleton } from '@/components/ui';
import { WorkflowGraph, WorkflowLogs } from '@/components/WorkflowGraph';

// Workflows that need a recruiter come first, then live ones, then finished ones.
const statusOrder = { waiting_approval: 0, running: 1, completed: 2, rejected: 3 };

export default function WorkflowsPage() {
  const token = useAppStore((state) => state.token);
  const { jobs, candidates, workflows, loading, error, reload } = useDashboardData();
  const requestedId = useSearchParams().get('id');
  const [selectedId, setSelectedId] = useState(requestedId);
  const [selectedWorkflow, setSelectedWorkflow] = useState(null);
  const [actionError, setActionError] = useState('');
  const [busy, setBusy] = useState(false);

  const jobTitles = Object.fromEntries(jobs.map((job) => [job.id, job.title]));
  const candidatesById = Object.fromEntries(candidates.map((candidate) => [candidate.id, candidate]));
  const sorted = [...workflows].sort(
    (a, b) => (statusOrder[a.status] ?? 9) - (statusOrder[b.status] ?? 9) || (b.created_at || '').localeCompare(a.created_at || '')
  );
  const activeId = selectedId || sorted[0]?.id;

  const loadSnapshot = useCallback(
    async (workflowId) => {
      const data = await apiFetch(`/workflow/${workflowId}`, { token });
      setSelectedWorkflow(data.workflow);
      return data.workflow;
    },
    [token]
  );

  useEffect(() => {
    if (!activeId) return;
    loadSnapshot(activeId).catch((requestError) => setActionError(requestError.message));
  }, [activeId, loadSnapshot]);

  async function runAction(path, body) {
    if (!selectedWorkflow) return;
    setActionError('');
    setBusy(true);
    try {
      await apiFetch(path, { method: 'POST', token, body: JSON.stringify(body) });
      // The engine continues in the background; follow it until it settles so the graph updates live.
      let snapshot = await loadSnapshot(selectedWorkflow.id);
      for (let attempt = 0; attempt < 15 && snapshot.status === 'running'; attempt += 1) {
        await new Promise((resolve) => setTimeout(resolve, 400));
        snapshot = await loadSnapshot(selectedWorkflow.id);
      }
      await reload();
    } catch (requestError) {
      setActionError(requestError.message);
    } finally {
      setBusy(false);
    }
  }

  const candidate = selectedWorkflow?.candidate;
  const firstLoad = loading && !workflows.length;

  return (
    <div className='space-y-6'>
      <SectionHeading
        eyebrow='Workflows'
        title='Visual execution graph'
        description='Inspect node states, retries, approvals, and logs in one control surface.'
      />
      {error || actionError ? <Alert>{actionError || error}</Alert> : null}
      <div className='grid grid-cols-1 gap-6 xl:grid-cols-[20rem_minmax(0,1fr)]'>
        <Card className='xl:self-start'>
          <p className='text-xs uppercase tracking-[0.25em] text-fg/45'>Execution list</p>
          <div className='stagger mt-4 space-y-2'>
            {firstLoad ? <><Skeleton className='h-16 w-full rounded-2xl' /><Skeleton className='h-16 w-full rounded-2xl' /></> : null}
            {sorted.map((workflow) => {
              const person = candidatesById[workflow.candidate_id];
              const selected = workflow.id === activeId;
              return (
                <button
                  key={workflow.id}
                  type='button'
                  aria-pressed={selected}
                  onClick={() => setSelectedId(workflow.id)}
                  className={cn(
                    'w-full rounded-2xl border px-4 py-3 text-left transition-[transform,background-color,border-color,box-shadow] duration-300 ease-out-expo active:scale-[0.98]',
                    selected
                      ? 'border-sky-500/50 bg-sky-500/10 ring-1 ring-sky-500/30'
                      : 'border-fg/10 bg-fg/5 hover:-translate-y-0.5 hover:border-fg/20 hover:bg-fg/[0.08]'
                  )}
                >
                  <div className='flex items-baseline justify-between gap-3'>
                    <span className='min-w-0 truncate font-medium text-fg'>{person?.name || workflow.id}</span>
                    <span className='shrink-0 text-xs tabular-nums text-fg/55'>Score {person?.match_score ?? 0}</span>
                  </div>
                  <div className='mt-0.5 truncate text-sm text-fg/55'>{jobTitles[workflow.job_id] || 'Unknown role'}</div>
                  <Badge tone={statusTone(workflow.status)} className='mt-2'>{humanize(workflow.status)}</Badge>
                </button>
              );
            })}
            {!firstLoad && !workflows.length ? <div className='rounded-2xl border border-dashed border-fg/10 px-4 py-8 text-center text-fg/45'>No workflows yet.</div> : null}
          </div>
        </Card>

        <Card className='min-w-0'>
          {selectedWorkflow ? (
            <div key={selectedWorkflow.id} className='animate-fadeIn space-y-5'>
              <div className='flex flex-wrap items-start justify-between gap-4'>
                <div className='flex min-w-0 items-center gap-3'>
                  <Avatar name={candidate?.name} className='h-12 w-12' />
                  <div className='min-w-0'>
                    <p className='text-xs uppercase tracking-[0.25em] text-fg/45'>Selected workflow</p>
                    <h2 className='mt-1 truncate text-2xl font-semibold'>{candidate?.name || selectedWorkflow.id}</h2>
                    <p className='truncate text-sm text-fg/55'>
                      {selectedWorkflow.job?.title || 'Unknown role'} · score {candidate?.match_score ?? 0} · <span className='font-mono text-xs'>{selectedWorkflow.id}</span>
                    </p>
                  </div>
                </div>
                <div className='flex flex-wrap gap-2'>
                  {selectedWorkflow.status === 'waiting_approval' ? (
                    <>
                      <Button disabled={busy} onClick={() => runAction('/workflow/approve', { workflowId: selectedWorkflow.id, decision: true })}>Approve</Button>
                      <Button disabled={busy} variant='secondary' onClick={() => runAction('/workflow/approve', { workflowId: selectedWorkflow.id, decision: false })}>Reject</Button>
                    </>
                  ) : null}
                  {selectedWorkflow.status === 'failed' ? (
                    <Button disabled={busy} onClick={() => runAction('/workflow/retry', { workflowId: selectedWorkflow.id })}>Retry</Button>
                  ) : null}
                </div>
              </div>
              <div className='flex flex-wrap gap-2'>
                <Badge tone={statusTone(selectedWorkflow.status)}>{humanize(selectedWorkflow.status)}</Badge>
                <Badge tone='info'>At: {humanize(selectedWorkflow.current_state)}</Badge>
                {selectedWorkflow.approval?.status ? (
                  <Badge tone={statusTone(selectedWorkflow.approval.status)}>Approval: {humanize(selectedWorkflow.approval.status)}</Badge>
                ) : null}
              </div>
              <div className='grid grid-cols-1 gap-5 2xl:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]'>
                <WorkflowGraph workflow={selectedWorkflow} />
                <WorkflowLogs logs={selectedWorkflow.logs} />
              </div>
            </div>
          ) : (
            <div className='rounded-[28px] border border-dashed border-fg/10 px-4 py-16 text-center text-fg/45'>
              {firstLoad || activeId ? 'Loading workflow…' : 'Select a workflow to inspect it.'}
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
