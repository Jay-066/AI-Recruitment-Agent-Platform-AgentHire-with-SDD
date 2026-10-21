'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Badge, Button } from '@/components/ui';
import { Logo } from '@/components/Logo';
import { ThemeToggle } from '@/components/ThemeToggle';

export function SiteHeader() {
  const pathname = usePathname();

  // The dashboard has its own sidebar with branding, theme switch, and account controls.
  if (pathname?.startsWith('/dashboard')) return null;

  return (
    <header className='sticky top-0 z-30 border-b border-fg/[0.08] bg-bg/70 backdrop-blur-xl'>
      <div className='mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 md:px-6'>
        <Link href='/' className='group min-w-0 rounded-2xl' aria-label='Agentic Hire AI home'>
          <Logo subtitle='Multi-Agent Recruitment Platform' subtitleClassName='hidden sm:block' />
        </Link>
        <div className='flex shrink-0 items-center gap-2 md:gap-3'>
          <Link
            href='/sdd'
            title='Spec-Driven Development'
            aria-current={pathname === '/sdd' ? 'page' : undefined}
            className='group hidden rounded-full md:inline-flex'
          >
            <Badge tone='info' className='group-hover:border-sky-500/40 group-hover:bg-sky-500/20 group-aria-[current=page]:border-sky-500/40 group-aria-[current=page]:bg-sky-500/20'>
              <span className='lg:hidden'>SDD</span>
              <span className='hidden lg:inline'>Spec-Driven Development</span>
            </Badge>
          </Link>
          <ThemeToggle />
          <Link href='/login' className='hidden rounded-2xl sm:block'>
            <Button variant='ghost'>Log in</Button>
          </Link>
          <Link href='/signup' className='hidden rounded-2xl sm:block'>
            <Button>Get started</Button>
          </Link>
        </div>
      </div>
    </header>
  );
}
