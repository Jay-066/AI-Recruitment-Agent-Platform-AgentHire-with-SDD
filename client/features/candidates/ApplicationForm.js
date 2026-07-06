'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { apiFetch } from '@/lib/api';
import { Button, Input, Card } from '@/components/ui';

const applicationSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().min(5),
  resume: z.any()
});

export function ApplicationForm({ jobId }) {
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const { register, handleSubmit, setValue, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(applicationSchema)
  });

  const onSubmit = async (values) => {
    try {
      setError('');
      const file = values.resume?.[0];
      if (!file) {
        throw new Error('Resume file is required');
      }

      const formData = new FormData();
      formData.append('name', values.name);
      formData.append('email', values.email);
      formData.append('phone', values.phone);
      formData.append('jobId', jobId);
      formData.append('resume', file);

      const data = await apiFetch('/candidates/upload', {
        method: 'POST',
        body: formData
      });

      setResult(data);
    } catch (requestError) {
      setError(requestError.message);
    }
  };

  return (
    <Card className='max-w-2xl'>
      <form className='space-y-4' onSubmit={handleSubmit(onSubmit)}>
        <div className='grid gap-4 md:grid-cols-2'>
          <div>
            <label className='field-label'>Full name</label>
            <Input placeholder='John Doe' {...register('name')} />
            {errors.name ? <p className='mt-2 text-sm text-rose-200'>{errors.name.message}</p> : null}
          </div>
          <div>
            <label className='field-label'>Email</label>
            <Input type='email' placeholder='john@example.com' {...register('email')} />
            {errors.email ? <p className='mt-2 text-sm text-rose-200'>{errors.email.message}</p> : null}
          </div>
        </div>

        <div>
          <label className='field-label'>Phone</label>
          <Input placeholder='+91 98765 43210' {...register('phone')} />
          {errors.phone ? <p className='mt-2 text-sm text-rose-200'>{errors.phone.message}</p> : null}
        </div>

        <div>
          <label className='field-label'>Resume PDF</label>
          <input
            type='file'
            accept='.pdf,.txt,.doc,.docx,application/pdf,text/plain'
            className='field-input py-2.5 file:mr-4 file:rounded-xl file:border-0 file:bg-white file:px-4 file:py-2 file:text-sm file:font-semibold file:text-slate-950'
            onChange={(event) => setValue('resume', event.target.files)}
          />
          {errors.resume ? <p className='mt-2 text-sm text-rose-200'>Upload a resume file.</p> : null}
        </div>

        {error ? <div className='rounded-2xl border border-rose-400/20 bg-rose-400/10 px-4 py-3 text-sm text-rose-100'>{error}</div> : null}

        <Button type='submit' className='w-full' disabled={isSubmitting}>{isSubmitting ? 'Submitting...' : 'Submit application'}</Button>
      </form>

      {result ? (
        <div className='mt-6 rounded-[24px] border border-emerald-400/20 bg-emerald-400/10 p-4 text-sm text-emerald-100'>
          Application submitted and workflow started.
          <div className='mt-2 text-white/80'>Workflow ID: {result.workflow.id}</div>
        </div>
      ) : null}
    </Card>
  );
}

