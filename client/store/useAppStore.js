import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const useAppStore = create(
  persist(
    (set, get) => ({
      token: '',
      user: null,
      jobs: [],
      candidates: [],
      workflows: [],
      analytics: null,
      setAuth: ({ token, user }) => set({ token, user }),
      clearAuth: () => set({ token: '', user: null }),
      setJobs: (jobs) => set({ jobs }),
      setCandidates: (candidates) => set({ candidates }),
      setWorkflows: (workflows) => set({ workflows }),
      setAnalytics: (analytics) => set({ analytics }),
      upsertJob: (job) =>
        set({ jobs: [job, ...get().jobs.filter((item) => item.id !== job.id)] }),
      upsertCandidate: (candidate) =>
        set({ candidates: [candidate, ...get().candidates.filter((item) => item.id !== candidate.id)] }),
      upsertWorkflow: (workflow) =>
        set({ workflows: [workflow, ...get().workflows.filter((item) => item.id !== workflow.id)] })
    }),
    {
      name: 'ar-platform-store',
      partialize: (state) => ({ token: state.token, user: state.user })
    }
  )
);

export default useAppStore;
