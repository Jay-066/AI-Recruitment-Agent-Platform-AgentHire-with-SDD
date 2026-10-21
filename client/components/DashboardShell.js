'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { LogOut, LayoutDashboard, Briefcase, Users, Workflow, BarChart3, Plus } from 'lucide-react';
import useAppStore from '@/store/useAppStore';
import { apiFetch } from '@/lib/api';
import { Alert, Avatar, Button } from '@/components/ui';
import { Logo, LogoMark } from '@/components/Logo';
import { NavTabs } from '@/components/NavTabs';
import { ThemeToggle } from '@/components/ThemeToggle';

const navItems = [
  { href: '/dashboard', label: 'Overview', icon: LayoutDashboard },
  { href: '/dashboard/jobs/create', label: 'Create job', icon: Plus },
  { href: '/dashboard/jobs', label: 'Jobs', icon: Briefcase },
  { href: '/dashboard/candidates', label: 'Candidates', icon: Users },
  { href: '/dashboard/workflows', label: 'Workflows', icon: Workflow },
  { href: '/dashboard/analytics', label: 'Analytics', icon: BarChart3 }
];

export function DashboardShell({ children }) {
  const router = useRouter();
  const pathname = usePathname();
  const token = useAppStore((state) => state.token);
  const user = useAppStore((state) => state.user);
  const setAuth = useAppStore((state) => state.setAuth);
  const clearAuth = useAppStore((state) => state.clearAuth);
  const [loading, setLoading] = useState(true);
  const [shellError, setShellError] = useState('');

  useEffect(() => {
    let mounted = true;

    async function loadUser() {
      if (!token) {
        setLoading(false);
        router.replace('/login');
        return;
      }

      try {
        const data = await apiFetch('/auth/me', { token });
        if (!mounted) return;
        setAuth({ token, user: data.user });
      } catch (error) {
        clearAuth();
        if (mounted) {
          setShellError(error.message);
          router.replace('/login');
        }
      } finally {
        if (mounted) setLoading(false);
      }
    }

    loadUser();

    return () => {
      mounted = false;
    };
  }, [clearAuth, router, setAuth, token]);

  // The page mounts only after the loading screen, and Next.js scrolls a newly mounted
  // page into view, which would hide the mobile top bar and tabs. Start at the top instead.
  useEffect(() => {
    if (!loading) window.scrollTo({ top: 0, behavior: 'instant' });
  }, [loading]);

  function handleLogout() {
    clearAuth();
    router.push('/login');
  }

  if (loading) {
    return (
      <div className='flex min-h-screen items-center justify-center bg-aurora px-6 text-fg surface-grid'>
        <div className='w-full max-w-md animate-fadeUp rounded-[32px] border border-fg/10 bg-fg/5 p-8 text-center shadow-soft'>
          <LogoMark className='mx-auto h-12 w-12 animate-pulse' />
          <p className='mt-6 text-sm uppercase tracking-[0.3em] text-fg/45'>Loading workspace</p>
          <h1 className='mt-3 text-2xl font-semibold'>Preparing your recruitment console</h1>
          <p className='mt-3 text-fg/60'>Verifying your session and loading the latest workflow state.</p>
        </div>
      </div>
    );
  }

  return (
    <div className='surface-grid min-h-screen bg-aurora text-fg'>
      <div className='mx-auto flex max-w-7xl gap-6 px-4 py-6 md:px-6'>
        <aside className='sticky top-6 hidden h-[calc(100vh-3rem)] w-72 shrink-0 flex-col justify-between overflow-y-auto rounded-[32px] border border-fg/10 bg-fg/5 p-5 shadow-soft lg:flex'>
          <div>
            <Link href='/' className='group mb-8 block rounded-2xl'>
              <Logo subtitle='Control room' />
            </Link>
            <NavTabs items={navItems} activeHref={pathname} />
          </div>

          <div className='mt-6 space-y-3'>
            <div className='flex items-center justify-between gap-3 rounded-[20px] border border-fg/10 bg-bg/60 py-2 pl-4 pr-2'>
              <span className='text-xs font-semibold uppercase tracking-[0.22em] text-fg/45'>Theme</span>
              <ThemeToggle />
            </div>
            <div className='rounded-[24px] border border-fg/10 bg-bg/60 p-4'>
              <div className='flex items-center gap-3'>
                <Avatar name={user?.name} />
                <div className='min-w-0'>
                  <div className='truncate font-medium text-fg'>{user?.name || 'Recruiter'}</div>
                  <div className='truncate text-sm text-fg/55'>{user?.email || ''}</div>
                </div>
              </div>
              <Button className='mt-4 w-full justify-center' variant='secondary' onClick={handleLogout}>
                <LogOut className='mr-2 h-4 w-4 transition-transform duration-300 group-hover:-translate-x-0.5' />
                Log out
              </Button>
            </div>
          </div>
        </aside>

        <main className='min-w-0 flex-1'>
          <div className='mb-4 flex items-center justify-between gap-3 rounded-[28px] border border-fg/10 bg-fg/5 px-4 py-3 lg:hidden'>
            <Link href='/' className='group flex min-w-0 items-center gap-3 rounded-2xl'>
              <LogoMark />
              <div className='min-w-0'>
                <div className='whitespace-nowrap text-[11px] font-semibold uppercase tracking-[0.2em] text-fg/45'>Signed in</div>
                <div className='truncate font-semibold'>{user?.name || 'Recruiter'}</div>
              </div>
            </Link>
            <div className='flex shrink-0 items-center gap-2'>
              <ThemeToggle />
              <Button variant='secondary' className='px-3' onClick={handleLogout} aria-label='Log out'>
                <LogOut className='h-4 w-4' />
              </Button>
            </div>
          </div>

          {shellError ? <Alert className='mb-4'>{shellError}</Alert> : null}

          <NavTabs items={navItems} activeHref={pathname} orientation='horizontal' className='mb-6 lg:hidden' />

          {children}
        </main>
      </div>
    </div>
  );
}
