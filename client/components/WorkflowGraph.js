'use client';

import ReactFlow, { Background, Controls, Handle, Position } from 'reactflow';
import 'reactflow/dist/style.css';
import { Badge } from '@/components/ui';

const statusTone = {
  running: 'info',
  success: 'success',
  failed: 'danger',
  waiting_approval: 'warn',
  pending: 'neutral'
};

export function WorkflowGraph({ workflow }) {
  const steps = workflow?.spec?.workflow || workflow?.steps || [];
  const nodeStates = workflow?.node_states || {};
  const nodes = steps.map((step, index) => ({
    id: step,
    position: { x: index * 240, y: 0 },
    data: { label: step.replaceAll('_', ' '), state: nodeStates[step] || (workflow?.current_state === step ? 'running' : 'pending') },
    style: {
      width: 210,
      borderRadius: 24,
      padding: 18,
      border: '1px solid rgba(255,255,255,0.10)',
      background:
        nodeStates[step] === 'success'
          ? 'rgba(16, 185, 129, 0.18)'
          : nodeStates[step] === 'failed'
            ? 'rgba(239, 68, 68, 0.18)'
            : nodeStates[step] === 'waiting_approval'
              ? 'rgba(245, 158, 11, 0.16)'
              : workflow?.current_state === step
                ? 'rgba(59, 130, 246, 0.18)'
                : 'rgba(255,255,255,0.05)',
      color: 'white',
      boxShadow: '0 18px 40px rgba(0,0,0,0.18)'
    }
  }));

  const edges = steps.slice(0, -1).map((step, index) => ({
    id: `${step}-${steps[index + 1]}`,
    source: step,
    target: steps[index + 1],
    animated: workflow?.current_state === step || workflow?.status === 'running',
    style: { stroke: 'rgba(255,255,255,0.22)', strokeWidth: 2 }
  }));

  if (!steps.length) {
    return (
      <div className='rounded-[28px] border border-white/10 bg-white/5 p-6 text-white/60'>
        Workflow data is not available yet.
      </div>
    );
  }

  return (
    <div className='space-y-4'>
      <div className='flex flex-wrap gap-2'>
        <Badge tone={statusTone[workflow?.status] || 'neutral'}>{workflow?.status || 'unknown'}</Badge>
        <Badge tone='info'>Active: {workflow?.current_state?.replaceAll('_', ' ')}</Badge>
        {workflow?.approval?.status ? <Badge tone={statusTone[workflow.approval.status] || 'neutral'}>{workflow.approval.status.replaceAll('_', ' ')}</Badge> : null}
      </div>
      <div className='h-[420px] overflow-hidden rounded-[28px] border border-white/10 bg-slate-950/70'>
        <ReactFlow nodes={nodes} edges={edges} fitView proOptions={{ hideAttribution: true }}>
          <Background gap={26} color='rgba(255,255,255,0.06)' />
          <Controls />
        </ReactFlow>
      </div>
      {workflow?.logs?.length ? (
        <div className='grid gap-3 md:grid-cols-2'>
          {workflow.logs.slice(-4).map((log) => (
            <div key={log.id} className='rounded-[24px] border border-white/10 bg-white/5 p-4 text-sm text-white/70'>
              <div className='flex items-center justify-between gap-3'>
                <div className='font-medium text-white'>{log.agent_name}</div>
                <Badge tone={statusTone[log.status] || 'neutral'}>{log.status}</Badge>
              </div>
              <p className='mt-2 break-words text-white/50'>{log.error || log.output || log.input}</p>
            </div>
          ))}
        </div>
      ) : null}
    </div>
  );
}
