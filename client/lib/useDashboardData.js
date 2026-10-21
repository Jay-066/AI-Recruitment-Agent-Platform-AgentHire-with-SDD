'use client';

import { useCallback, useEffect, useState } from 'react';
import { apiFetch } from '@/lib/api';
import useAppStore from '@/store/useAppStore';

// Loads jobs, candidates, and workflows into the shared store so every dashboard tab can join
// them (a candidate's job title, a workflow's candidate) without extra requests. Data from a
// previous tab stays on screen while the refresh runs.
export function useDashboardData() {
  const token = useAppStore((state) => state.token);
  const jobs = useAppStore((state) => state.jobs);
  const candidates = useAppStore((state) => state.candidates);
  const workflows = useAppStore((state) => state.workflows);
  const setJobs = useAppStore((state) => state.setJobs);
  const setCandidates = useAppStore((state) => state.setCandidates);
  const setWorkflows = useAppStore((state) => state.setWorkflows);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const reload = useCallback(async () => {
    try {
      const [jobData, candidateData, workflowData] = await Promise.all([
        apiFetch('/jobs', { token }),
        apiFetch('/candidates', { token }),
        apiFetch('/workflow', { token })
      ]);
      setJobs(jobData.jobs || []);
      setCandidates(candidateData.candidates || []);
      setWorkflows(workflowData.workflows || []);
      setError('');
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setLoading(false);
    }
  }, [setCandidates, setJobs, setWorkflows, token]);

  useEffect(() => {
    reload();
  }, [reload]);

  return { jobs, candidates, workflows, loading, error, reload };
}
