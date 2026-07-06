'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { LogOut, LayoutDashboard, Briefcase, Users, Workflow, BarChart3, Plus } from 'lucide-react';
import useAppStore from '@/store/useAppStore';
import { apiFetch } from '@/lib/api';
import { Button, NavLinkButton } from '@/components/ui';

const navItems = [
  { href: '/dashboard', label: 'Overview', icon: LayoutDashboard },
  { href: '/dashboard/jobs', label: 'Jobs', icon: Briefcase },
  { href: '/dashboard/jobs/create', label: 'Create job', icon: Plus },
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

  function handleLogout() {
    clearAuth();
    router.push('/login');
  }

  if (loading) {
    return (
      <div className='min-h-screen bg-aurora px-6 py-24 text-white'>
        <div className='mx-auto max-w-3xl animate-fadeUp rounded-[32px] border border-white/10 bg-white/5 p-8 text-center shadow-soft'>
          <p className='text-sm uppercase tracking-[0.3em] text-white/45'>Loading workspace</p>
          <h1 className='mt-4 text-3xl font-semibold'>Preparing your recruitment console</h1>
          <p className='mt-3 text-white/60'>Verifying your session and loading the latest workflow state.</p>
        </div>
      </div>
    );
  }

  return (
    <div className='min-h-screen bg-aurora text-white'>
      <div className='mx-auto flex max-w-7xl gap-6 px-4 py-6 md:px-6'>
        <aside className='sticky top-6 hidden h-[calc(100vh-3rem)] w-72 shrink-0 flex-col justify-between rounded-[32px] border border-white/10 bg-white/5 p-5 backdrop-blur-xl lg:flex'>
          <div>
            <Link href='/' className='mb-6 flex items-center gap-3'>
              <div className='flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-400 to-emerald-300 text-slate-950 shadow-glow'>
                AI
              </div>
              <div>
                <div className='text-xs font-semibold uppercase tracking-[0.28em] text-white/45'>Recruitment OS</div>
                <div className='text-lg font-semibold text-white'>Control room</div>
              </div>
            </Link>
            <div className='space-y-1'>
              {navItems.map((item) => {
                const ActiveIcon = item.icon;
                const active = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`flex items-center gap-3 rounded-2xl px-4 py-3 text-sm transition ${active ? 'bg-white text-slate-950' : 'text-white/70 hover:bg-white/[0.08] hover:text-white'}`}
                  >
                    <ActiveIcon className='h-4 w-4' />
                    {item.label}
                  </Link>
                );
              })}
            </div>
          </div>
          <div className='rounded-[24px] border border-white/10 bg-slate-950/60 p-4'>
            <div className='text-xs uppercase tracking-[0.22em] text-white/45'>Signed in</div>
            <div className='mt-2 font-medium text-white'>{user?.name || 'Recruiter'}</div>
            <div className='text-sm text-white/55'>{user?.email || ''}</div>
            <Button className='mt-4 w-full justify-center' variant='secondary' onClick={handleLogout}>
              <LogOut className='mr-2 h-4 w-4' />
              Log out
            </Button>
          </div>
        </aside>

        <main className='min-w-0 flex-1'>
          <div className='mb-6 flex items-center justify-between gap-4 rounded-[28px] border border-white/10 bg-white/5 px-5 py-4 backdrop-blur-xl lg:hidden'>
            <div>
              <div className='text-xs uppercase tracking-[0.28em] text-white/45'>Recruitment OS</div>
              <div className='text-lg font-semibold'>{user?.name || 'Recruiter'}</div>
            </div>
            <Button variant='secondary' onClick={handleLogout}>Log out</Button>
          </div>

          {shellError ? (
            <div className='mb-4 rounded-2xl border border-rose-400/20 bg-rose-400/10 px-4 py-3 text-sm text-rose-100'>
              {shellError}
            </div>
          ) : null}

          <div className='mb-6 flex flex-wrap gap-2 lg:hidden'>
            {navItems.map((item) => (
              <NavLinkButton key={item.href} href={item.href} active={pathname === item.href}>
                {item.label}
              </NavLinkButton>
            ))}
          </div>

          {children}
        </main>
      </div>
    </div>
  );
}


