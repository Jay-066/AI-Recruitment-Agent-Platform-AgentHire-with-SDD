'use client';

import ReactFlow, { Background, Controls, Position } from 'reactflow';
import 'reactflow/dist/style.css';
import { Badge } from '@/components/ui';
import { humanize, statusTone } from '@/lib/utils';

const NODE_GAP = 80;

const nodeBackgrounds = {
  success: 'rgba(16, 185, 129, 0.18)',
  failed: 'rgba(239, 68, 68, 0.18)',
  rejected: 'rgba(239, 68, 68, 0.18)',
  waiting_approval: 'rgba(245, 158, 11, 0.18)',
  running: 'rgba(59, 130, 246, 0.2)',
  pending: 'rgb(var(--fg) / 0.05)',
  skipped: 'rgb(var(--fg) / 0.03)'
};

// Derives each step's state from the append-only workflow log (plus the approval record and
// the engine's position), which stays accurate even when the stored node_states drift.
function stepStates(workflow) {
  const steps = workflow?.spec?.workflow || workflow?.steps || [];
  const logs = workflow?.logs || [];

  return steps.map((step, index) => {
    const stepLogs = logs.filter((log) => log.agent_name === step);
    let state = 'pending';

    if (step === 'human_approval') {
      const approval = workflow?.approval?.status;
      if (approval === 'approved') state = 'success';
      else if (approval === 'rejected') state = 'rejected';
      else if (workflow?.status === 'waiting_approval') state = 'waiting_approval';
    } else if (stepLogs.some((log) => log.status === 'success')) {
      state = 'success';
    } else if (stepLogs.some((log) => log.status === 'failed')) {
      state = 'failed';
    }

    if (state === 'pending' && workflow?.status === 'running' && index === workflow?.current_step_index) state = 'running';
    if (state === 'pending' && workflow?.status === 'rejected') state = 'skipped';

    return { step, state, attempts: stepLogs.length };
  });
}

export function WorkflowGraph({ workflow }) {
  const states = stepStates(workflow);

  if (!states.length) {
    return <div className='rounded-[28px] border border-fg/10 bg-fg/5 p-6 text-fg/60'>Workflow data is not available yet.</div>;
  }

  const nodes = states.map(({ step, state, attempts }, index) => ({
    id: step,
    position: { x: 0, y: index * NODE_GAP },
    sourcePosition: Position.Bottom,
    targetPosition: Position.Top,
    data: {
      label: (
        <div className='text-left'>
          <div className='text-[13px] font-semibold'>{humanize(step)}</div>
          <div className='mt-0.5 text-[11px] opacity-70'>
            {humanize(state)}
            {attempts > 1 ? ` · ${attempts} attempts` : ''}
          </div>
        </div>
      )
    },
    style: {
      width: 220,
      padding: '10px 14px',
      borderRadius: 16,
      border: '1px solid rgb(var(--fg) / 0.12)',
      background: nodeBackgrounds[state],
      color: 'rgb(var(--fg))',
      opacity: state === 'skipped' ? 0.55 : 1,
      boxShadow: 'var(--shadow-soft)'
    }
  }));

  const edges = states.slice(0, -1).map(({ step, state }, index) => {
    const next = states[index + 1];
    return {
      id: `${step}-${next.step}`,
      source: step,
      target: next.step,
      type: 'straight',
      animated: next.state === 'running',
      style: { stroke: state === 'success' ? 'rgba(16, 185, 129, 0.7)' : 'rgb(var(--fg) / 0.2)', strokeWidth: 2 }
    };
  });

  return (
    <div className='h-[600px] overflow-hidden rounded-[28px] border border-fg/10 bg-bg/70'>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        fitView
        fitViewOptions={{ padding: 0.12, maxZoom: 1 }}
        nodesDraggable={false}
        nodesConnectable={false}
        elementsSelectable={false}
        zoomOnScroll={false}
        preventScrolling={false}
        proOptions={{ hideAttribution: true }}
      >
        <Background gap={26} />
        <Controls showInteractive={false} />
      </ReactFlow>
    </div>
  );
}

function parseOutput(output) {
  try {
    return JSON.parse(output);
  } catch (_error) {
    return null;
  }
}

const summaries = {
  resume_parser: (o) => o?.parsedResume && `Found ${o.parsedResume.skills?.length ?? 0} skills (${o.parsedResume.skills?.join(', ') || 'none'}) and ${o.parsedResume.experience ?? 0} ${o.parsedResume.experience === 1 ? 'year' : 'years'} of experience.`,
  embedding_agent: (o) => o?.embeddings && `Built ${Object.keys(o.embeddings).length} vectors: ${Object.keys(o.embeddings).join(', ')}.`,
  matching_agent: (o) => o?.matching && `Scored ${o.matching.match_score}/100, missing ${o.matching.missing_skills?.length ? o.matching.missing_skills.join(', ') : 'no required skills'}. Recommends ${o.matching.recommendation}.`,
  shortlisting_agent: (o) => o?.shortlisting && `Decision: ${o.shortlisting.decision} (minimum score ${o.shortlisting.threshold}).`,
  human_approval: (o) => o && (o.approved ? 'Approved by the recruiter.' : 'Rejected by the recruiter.'),
  interview_agent: (o) => o?.interview && `Planned ${o.interview.rounds} rounds with ${o.interview.questions?.length ?? 0} questions and ${o.interview.coding_tasks?.length ?? 0} coding tasks.`,
  email_agent: (o) => o?.email && `${humanize(o.email.type)} email ${o.email.status} for ${o.email.to}.`
};

function summarize(log) {
  if (log.status === 'failed') return log.error || 'The agent failed.';
  return summaries[log.agent_name]?.(parseOutput(log.output)) || 'Completed.';
}

export function WorkflowLogs({ logs = [] }) {
  if (!logs.length) return null;

  return (
    <div>
      <p className='text-xs uppercase tracking-[0.25em] text-fg/45'>Agent log</p>
      <ol className='stagger mt-3 space-y-2'>
        {logs.map((log) => (
          <li key={log.id} className='rounded-2xl border border-fg/10 bg-fg/[0.03] px-4 py-3'>
            <div className='flex flex-wrap items-center justify-between gap-2'>
              <span className='font-medium text-fg'>{humanize(log.agent_name)}</span>
              <span className='flex items-center gap-2'>
                <span className='text-xs tabular-nums text-fg/45'>{new Date(log.created_at).toLocaleTimeString()}</span>
                <Badge tone={statusTone(log.status)}>{humanize(log.status)}</Badge>
              </span>
            </div>
            <p className='mt-1 text-sm leading-6 text-fg/60'>{summarize(log)}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
