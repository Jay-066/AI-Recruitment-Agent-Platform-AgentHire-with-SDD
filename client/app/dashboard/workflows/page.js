'use client';

import { useEffect, useState } from 'react';
import { apiFetch } from '@/lib/api';
import useAppStore from '@/store/useAppStore';
import { Badge, Button, Card, SectionHeading } from '@/components/ui';
import { WorkflowGraph } from '@/components/WorkflowGraph';

export default function WorkflowsPage() {
  const token = useAppStore((state) => state.token);
  const workflows = useAppStore((state) => state.workflows);
  const setWorkflows = useAppStore((state) => state.setWorkflows);
  const [selectedWorkflow, setSelectedWorkflow] = useState(null);
  const [loading, setLoading] = useState(true);
  const [actionError, setActionError] = useState('');

  useEffect(() => {
    let mounted = true;
    async function load() {
      const data = await apiFetch('/workflow', { token });
      if (mounted) {
        setWorkflows(data.workflows || []);
        setLoading(false);
        if (data.workflows?.[0]) {
          const snapshot = await apiFetch(`/workflow/${data.workflows[0].id}`, { token });
          if (mounted) {
            setSelectedWorkflow(snapshot.workflow);
          }
        }
      }
    }
    load().catch((error) => {
      if (mounted) {
        setActionError(error.message);
        setLoading(false);
      }
    });
    return () => {
      mounted = false;
    };
  }, [setWorkflows, token]);

  async function refreshWorkflow(workflowId) {
    const data = await apiFetch(`/workflow/${workflowId}`, { token });
    setSelectedWorkflow(data.workflow);
    setWorkflows((workflows || []).map((workflow) => (workflow.id === workflowId ? data.workflow : workflow)));
  }

  async function handleApproval(decision) {
    if (!selectedWorkflow) return;
    setActionError('');
    await apiFetch('/workflow/approve', {
      method: 'POST',
      token,
      body: JSON.stringify({ workflowId: selectedWorkflow.id, decision })
    });
    await refreshWorkflow(selectedWorkflow.id);
  }

  async function handleRetry() {
    if (!selectedWorkflow) return;
    setActionError('');
    await apiFetch('/workflow/retry', {
      method: 'POST',
      token,
      body: JSON.stringify({ workflowId: selectedWorkflow.id })
    });
    await refreshWorkflow(selectedWorkflow.id);
  }

  return (
    <div className='space-y-6'>
      <SectionHeading
        eyebrow='Workflows'
        title='Visual execution graph'
        description='Inspect node states, retries, approvals, and logs in one control surface.'
      />
      {actionError ? <div className='rounded-2xl border border-rose-400/20 bg-rose-400/10 px-4 py-3 text-sm text-rose-100'>{actionError}</div> : null}
      <div className='grid gap-6 xl:grid-cols-[0.38fr_0.62fr]'>
        <Card>
          <p className='text-xs uppercase tracking-[0.25em] text-white/45'>Execution list</p>
          <div className='mt-4 space-y-3'>
            {loading ? <div className='text-white/50'>Loading workflows...</div> : null}
            {workflows.map((workflow) => (
              <button
                key={workflow.id}
                type='button'
                onClick={async () => setSelectedWorkflow((await apiFetch(`/workflow/${workflow.id}`, { token })).workflow)}
                className={`w-full rounded-2xl border px-4 py-3 text-left transition ${selectedWorkflow?.id === workflow.id ? 'border-white/20 bg-white text-slate-950' : 'border-white/10 bg-white/5 text-white hover:bg-white/[0.08]'}`}
              >
                <div className='flex items-center justify-between gap-3'>
                  <div className='font-medium'>{workflow.id}</div>
                  <Badge tone={workflow.status === 'completed' ? 'success' : workflow.status === 'rejected' ? 'danger' : workflow.status === 'waiting_approval' ? 'warn' : 'info'}>{workflow.status}</Badge>
                </div>
                <div className='mt-2 text-sm opacity-70'>Current: {workflow.current_state}</div>
              </button>
            ))}
            {!loading && !workflows.length ? <div className='rounded-2xl border border-dashed border-white/10 px-4 py-8 text-center text-white/45'>No workflows yet.</div> : null}
          </div>
        </Card>

        <Card>
          {selectedWorkflow ? (
            <div className='space-y-5'>
              <div className='flex flex-wrap items-center justify-between gap-3'>
                <div>
                  <p className='text-xs uppercase tracking-[0.25em] text-white/45'>Selected workflow</p>
                  <h2 className='mt-2 text-2xl font-semibold'>{selectedWorkflow.id}</h2>
                </div>
                <div className='flex flex-wrap gap-2'>
                  {selectedWorkflow.status === 'waiting_approval' ? <Button onClick={() => handleApproval(true)}>Approve</Button> : null}
                  {selectedWorkflow.status === 'waiting_approval' ? <Button variant='secondary' onClick={() => handleApproval(false)}>Reject</Button> : null}
                  {selectedWorkflow.status === 'failed' ? <Button onClick={handleRetry}>Retry</Button> : null}
                </div>
              </div>
              <WorkflowGraph workflow={selectedWorkflow} />
            </div>
          ) : (
            <div className='rounded-[28px] border border-dashed border-white/10 px-4 py-16 text-center text-white/45'>Select a workflow to inspect it.</div>
          )}
        </Card>
      </div>
    </div>
  );
}


