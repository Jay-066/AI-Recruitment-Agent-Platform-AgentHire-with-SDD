import Link from 'next/link';
import { AuthForm } from '@/features/auth/AuthForm';

export default function SignupPage() {
  return (
    <main className='surface-grid px-4 py-12 md:px-6 md:py-16'>
      <div className='mx-auto grid max-w-6xl gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center'>
        <div className='max-w-xl animate-fadeUp'>
          <p className='text-xs font-semibold uppercase tracking-[0.28em] text-white/45'>Sign up</p>
          <h1 className='mt-4 text-5xl font-semibold leading-tight text-white'>Create the workspace that will run your hiring ops.</h1>
          <p className='mt-5 text-lg leading-8 text-white/65'>
            The backend seeds a demo recruiter account, but you can create your own recruiter login and start building jobs immediately.
          </p>
          <p className='mt-6 text-sm text-white/50'>Already have access? <Link href='/login' className='text-white underline decoration-white/30 underline-offset-4'>Log in</Link>.</p>
        </div>
        <div className='justify-self-end'>
          <AuthForm mode='signup' />
        </div>
      </div>
    </main>
  );
}
