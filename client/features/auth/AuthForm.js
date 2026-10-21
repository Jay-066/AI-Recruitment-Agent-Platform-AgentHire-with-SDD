'use client';

import { useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useRouter } from 'next/navigation';
import { apiFetch } from '@/lib/api';
import useAppStore from '@/store/useAppStore';
import { Alert, Button, Input, Card } from '@/components/ui';

const loginSchema = z.object({
  email: z.string().email('Enter a valid email'),
  password: z.string().min(8, 'Use at least 8 characters')
});

const signupSchema = loginSchema.extend({
  name: z.string().min(2, 'Enter your name')
});

export function AuthForm({ mode = 'login' }) {
  const router = useRouter();
  const setAuth = useAppStore((state) => state.setAuth);
  const [error, setError] = useState('');
  const schema = useMemo(() => (mode === 'login' ? loginSchema : signupSchema), [mode]);
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(schema),
    defaultValues: mode === 'login' ? { email: 'recruiter@demo.com', password: 'Recruiter123!' } : { name: '', email: '', password: '' }
  });

  const onSubmit = async (values) => {
    try {
      setError('');
      const endpoint = mode === 'login' ? '/auth/login' : '/auth/signup';
      const data = await apiFetch(endpoint, {
        method: 'POST',
        body: JSON.stringify({ ...values, role: 'recruiter' })
      });
      setAuth(data);
      router.push('/dashboard');
    } catch (requestError) {
      setError(requestError.message);
    }
  };

  return (
    <Card className='max-w-lg'>
      <div className='mb-6'>
        <p className='text-xs uppercase tracking-[0.25em] text-fg/45'>{mode === 'login' ? 'Welcome back' : 'Create account'}</p>
        <h1 className='mt-2 text-3xl font-semibold text-fg'>{mode === 'login' ? 'Log in to the control room' : 'Launch your recruiting workspace'}</h1>
      </div>

      <form className='space-y-4' onSubmit={handleSubmit(onSubmit)}>
        {mode === 'signup' ? (
          <div>
            <label className='field-label'>Name</label>
            <Input placeholder='Jayanth' {...register('name')} />
            {errors.name ? <p className='mt-2 text-sm text-rose-600 dark:text-rose-200'>{errors.name.message}</p> : null}
          </div>
        ) : null}

        <div>
          <label className='field-label'>Email</label>
          <Input type='email' placeholder='recruiter@demo.com' {...register('email')} />
          {errors.email ? <p className='mt-2 text-sm text-rose-600 dark:text-rose-200'>{errors.email.message}</p> : null}
        </div>

        <div>
          <label className='field-label'>Password</label>
          <Input type='password' placeholder='Recruiter123!' {...register('password')} />
          {errors.password ? <p className='mt-2 text-sm text-rose-600 dark:text-rose-200'>{errors.password.message}</p> : null}
        </div>

        {error ? <Alert>{error}</Alert> : null}

        <Button className='w-full py-3 text-base' type='submit' disabled={isSubmitting}>
          {isSubmitting ? 'Working...' : mode === 'login' ? 'Log in' : 'Create account'}
        </Button>
      </form>

      {mode === 'login' ? (
        <div className='mt-6 rounded-[24px] border border-fg/10 bg-fg/5 p-4 text-sm text-fg/65'>
          Demo credentials are pre-seeded on the backend.
          <div className='mt-2 font-medium text-fg'>recruiter@demo.com / Recruiter123!</div>
        </div>
      ) : null}
    </Card>
  );
}

