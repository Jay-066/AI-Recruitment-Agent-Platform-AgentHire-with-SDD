'use client';

import { useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useRouter } from 'next/navigation';
import { apiFetch } from '@/lib/api';
import useAppStore from '@/store/useAppStore';
import { Button, Input, Textarea, Card } from '@/components/ui';

const jobSchema = z.object({
  title: z.string().min(3),
  description: z.string().min(10),
  required_skills: z.string().min(2),
  preferred_skills: z.string().optional(),
  min_experience: z.coerce.number().min(0)
});

export function JobForm({ initialValues }) {
  const router = useRouter();
  const token = useAppStore((state) => state.token);
  const upsertJob = useAppStore((state) => state.upsertJob);
  const [error, setError] = useState('');
  const defaultValues = useMemo(() => ({
    title: initialValues?.title || '',
    description: initialValues?.description || '',
    required_skills: (initialValues?.required_skills || []).join(', '),
    preferred_skills: (initialValues?.preferred_skills || []).join(', '),
    min_experience: initialValues?.min_experience ?? 0
  }), [initialValues]);
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(jobSchema),
    defaultValues
  });

  const onSubmit = async (values) => {
    try {
      setError('');
      const payload = {
        title: values.title,
        description: values.description,
        required_skills: values.required_skills.split(',').map((value) => value.trim()).filter(Boolean),
        preferred_skills: (values.preferred_skills || '').split(',').map((value) => value.trim()).filter(Boolean),
        min_experience: Number(values.min_experience)
      };

      const data = await apiFetch(initialValues?.id ? `/jobs/${initialValues.id}` : '/jobs', {
        method: initialValues?.id ? 'PUT' : 'POST',
        token,
        body: JSON.stringify(payload)
      });

      upsertJob(data.job);
      router.push('/dashboard/jobs');
    } catch (requestError) {
      setError(requestError.message);
    }
  };

  return (
    <Card className='max-w-3xl'>
      <form className='space-y-5' onSubmit={handleSubmit(onSubmit)}>
        <div className='grid gap-5 md:grid-cols-2'>
          <div>
            <label className='field-label'>Job title</label>
            <Input placeholder='Frontend Developer' {...register('title')} />
            {errors.title ? <p className='mt-2 text-sm text-rose-200'>{errors.title.message}</p> : null}
          </div>
          <div>
            <label className='field-label'>Minimum experience</label>
            <Input type='number' min='0' {...register('min_experience')} />
            {errors.min_experience ? <p className='mt-2 text-sm text-rose-200'>{errors.min_experience.message}</p> : null}
          </div>
        </div>

        <div>
          <label className='field-label'>Description</label>
          <Textarea placeholder='Describe the role, stack, and expectations.' {...register('description')} />
          {errors.description ? <p className='mt-2 text-sm text-rose-200'>{errors.description.message}</p> : null}
        </div>

        <div className='grid gap-5 md:grid-cols-2'>
          <div>
            <label className='field-label'>Required skills</label>
            <Input placeholder='React, JavaScript, CSS' {...register('required_skills')} />
            {errors.required_skills ? <p className='mt-2 text-sm text-rose-200'>{errors.required_skills.message}</p> : null}
          </div>
          <div>
            <label className='field-label'>Preferred skills</label>
            <Input placeholder='Next.js, Tailwind CSS' {...register('preferred_skills')} />
          </div>
        </div>

        {error ? <div className='rounded-2xl border border-rose-400/20 bg-rose-400/10 px-4 py-3 text-sm text-rose-100'>{error}</div> : null}

        <div className='flex flex-wrap gap-3'>
          <Button type='submit' disabled={isSubmitting}>{isSubmitting ? 'Saving...' : initialValues?.id ? 'Update job' : 'Create job'}</Button>
          <Button type='button' variant='secondary' onClick={() => router.push('/dashboard/jobs')}>Cancel</Button>
        </div>
      </form>
    </Card>
  );
}

