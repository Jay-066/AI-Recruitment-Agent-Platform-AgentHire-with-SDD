import Link from 'next/link';
import { Badge, Button } from '@/components/ui';

export function SiteHeader() {
  return (
    <header className='sticky top-0 z-30 border-b border-white/[0.08] bg-slate-950/70 backdrop-blur-xl'>
      <div className='mx-auto flex max-w-7xl items-center justify-between px-4 py-4 md:px-6'>
        <Link href='/' className='flex items-center gap-3'>
          <div className='flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-400 to-emerald-300 text-slate-950 shadow-glow'>
            AI
          </div>
          <div>
            <div className='text-sm font-semibold uppercase tracking-[0.28em] text-white/45'>Recruitment OS</div>
            <div className='text-base font-semibold text-white'>AI Recruitment Organization</div>
          </div>
        </Link>
        <div className='hidden items-center gap-3 md:flex'>
          <Badge tone='info'>Spec-driven</Badge>
          <Link href='/login'>
            <Button variant='ghost'>Log in</Button>
          </Link>
          <Link href='/signup'>
            <Button>Get started</Button>
          </Link>
        </div>
      </div>
    </header>
  );
}

