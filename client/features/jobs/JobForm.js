'use client';

import { useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useRouter } from 'next/navigation';
import { apiFetch } from '@/lib/api';
import useAppStore from '@/store/useAppStore';
import { Alert, Button, Input, Textarea, Card } from '@/components/ui';
import { EMPLOYMENT_TYPES, POSTING_CHANNELS, WORK_MODES } from '@/features/jobs/jobOptions';

const jobSchema = z.object({
  title: z.string().min(3, 'Use at least 3 characters'),
  description: z.string().min(10, 'Describe the role in at least 10 characters'),
  required_skills: z.string().min(2, 'List at least one required skill'),
  preferred_skills: z.string().optional(),
  min_experience: z.coerce.number().min(0),
  location: z.string().max(120).optional(),
  work_mode: z.enum(WORK_MODES),
  employment_type: z.enum(EMPLOYMENT_TYPES),
  compensation: z.string().max(120).optional(),
  responsibilities: z.string().optional(),
  benefits: z.string().optional(),
  posted_on: z.array(z.string()).optional()
});

const splitList = (value) => (value || '').split(',').map((item) => item.trim()).filter(Boolean);
// One item per line; leading bullets like "-" or "•" are dropped.
const splitLines = (value) => (value || '').split('\n').map((line) => line.replace(/^\s*[-•*]\s*/, '').trim()).filter(Boolean);

function FieldError({ error }) {
  return error ? <p className='mt-2 text-sm text-rose-600 dark:text-rose-200'>{error.message}</p> : null;
}

function Optional() {
  return (
    <span className='ml-1.5 inline-flex items-center rounded-full border border-fg/10 bg-fg/5 px-2 py-0.5 align-middle text-[10px] font-semibold uppercase tracking-[0.14em] text-fg/50'>
      Optional
    </span>
  );
}

// Always-visible options rendered as selectable chips (radio for one choice, checkbox for many).
function ChoiceChips({ type, options, registration, labelledBy, label }) {
  return (
    <div
      role={type === 'radio' ? 'radiogroup' : 'group'}
      aria-labelledby={labelledBy}
      aria-label={labelledBy ? undefined : label}
      className='flex flex-wrap gap-2'
    >
      {options.map((option) => (
        <label key={option} className='cursor-pointer'>
          <input type={type} value={option} className='peer sr-only' {...registration} />
          <span className='inline-flex items-center rounded-full border border-fg/10 bg-fg/5 px-4 py-2 text-sm font-medium text-fg/70 transition-[background-color,border-color,color] duration-150 hover:border-fg/20 hover:text-fg peer-checked:border-fg peer-checked:bg-fg peer-checked:text-bg peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent2/80'>
            {option}
          </span>
        </label>
      ))}
    </div>
  );
}

function FormSection({ title, hint, children }) {
  return (
    <fieldset className='space-y-5 border-t border-fg/10 pt-6 first:border-t-0 first:pt-0'>
      <div>
        <legend className='text-lg font-semibold text-fg'>{title}</legend>
        {hint ? <p className='mt-1 text-sm text-fg/55'>{hint}</p> : null}
      </div>
      {children}
    </fieldset>
  );
}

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
    min_experience: initialValues?.min_experience ?? 0,
    location: initialValues?.location || '',
    work_mode: initialValues?.work_mode || 'Hybrid',
    employment_type: initialValues?.employment_type || 'Full-time',
    compensation: initialValues?.compensation || '',
    responsibilities: (initialValues?.responsibilities || []).join('\n'),
    benefits: (initialValues?.benefits || []).join('\n'),
    posted_on: initialValues?.posted_on || []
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
        required_skills: splitList(values.required_skills),
        preferred_skills: splitList(values.preferred_skills),
        min_experience: Number(values.min_experience),
        location: values.location?.trim() || undefined,
        work_mode: values.work_mode,
        employment_type: values.employment_type,
        compensation: values.compensation?.trim() || undefined,
        responsibilities: splitLines(values.responsibilities),
        benefits: splitLines(values.benefits),
        posted_on: values.posted_on || []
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
      <form className='space-y-6' onSubmit={handleSubmit(onSubmit)}>
        <FormSection title='Basics'>
          <div className='grid grid-cols-1 gap-5 md:grid-cols-2'>
            <div>
              <label className='field-label' htmlFor='job-title'>Job title</label>
              <Input id='job-title' placeholder='Frontend Developer' {...register('title')} />
              <FieldError error={errors.title} />
            </div>
            <div>
              <label className='field-label' htmlFor='job-experience'>Minimum experience (years)</label>
              <Input id='job-experience' type='number' min='0' {...register('min_experience')} />
              <FieldError error={errors.min_experience} />
            </div>
            <div>
              <label className='field-label' htmlFor='job-location'>Location <Optional /></label>
              <Input id='job-location' placeholder='Bengaluru, India' {...register('location')} />
            </div>
            <div>
              <label className='field-label' htmlFor='job-compensation'>Compensation <Optional /></label>
              <Input id='job-compensation' placeholder='₹14–22 LPA' {...register('compensation')} />
            </div>
            <div className='md:col-span-2'>
              <p id='job-work-mode' className='field-label'>Work mode</p>
              <ChoiceChips type='radio' labelledBy='job-work-mode' options={WORK_MODES} registration={register('work_mode')} />
            </div>
            <div className='md:col-span-2'>
              <p id='job-employment' className='field-label'>Employment type</p>
              <ChoiceChips type='radio' labelledBy='job-employment' options={EMPLOYMENT_TYPES} registration={register('employment_type')} />
            </div>
          </div>
        </FormSection>

        <FormSection title='Job description' hint='Shown to candidates on the public job page.'>
          <div>
            <label className='field-label' htmlFor='job-description'>About the role</label>
            <Textarea id='job-description' placeholder='Describe the role, the team, and what success looks like.' {...register('description')} />
            <FieldError error={errors.description} />
          </div>
          <div>
            <label className='field-label' htmlFor='job-responsibilities'>Responsibilities <Optional /> <span className='text-fg/40'>One per line</span></label>
            <Textarea id='job-responsibilities' placeholder={'Build and ship recruiter-facing features\nReview pull requests with the team'} {...register('responsibilities')} />
          </div>
          <div>
            <label className='field-label' htmlFor='job-benefits'>What you offer <Optional /> <span className='text-fg/40'>One per line</span></label>
            <Textarea id='job-benefits' placeholder={'Health insurance for you and your family\nAnnual learning budget'} {...register('benefits')} />
          </div>
        </FormSection>

        <FormSection title='Skills' hint='The agents score every resume against these.'>
          <div className='grid grid-cols-1 gap-5 md:grid-cols-2'>
            <div>
              <label className='field-label' htmlFor='job-required'>Required skills</label>
              <Input id='job-required' placeholder='React, JavaScript, CSS' {...register('required_skills')} />
              <FieldError error={errors.required_skills} />
            </div>
            <div>
              <label className='field-label' htmlFor='job-preferred'>Preferred skills <Optional /></label>
              <Input id='job-preferred' placeholder='Next.js, Tailwind CSS' {...register('preferred_skills')} />
            </div>
          </div>
        </FormSection>

        <FormSection title={<>Where to post <Optional /></>} hint='The Agentic Hire careers page is always included. Pick the other channels where you advertise this job.'>
          <ChoiceChips type='checkbox' label='Posting channels' options={POSTING_CHANNELS} registration={register('posted_on')} />
        </FormSection>

        {error ? <Alert>{error}</Alert> : null}

        <div className='flex flex-wrap gap-3 border-t border-fg/10 pt-6'>
          <Button type='submit' disabled={isSubmitting}>{isSubmitting ? 'Saving...' : initialValues?.id ? 'Update job' : 'Create job'}</Button>
          <Button type='button' variant='secondary' onClick={() => router.push('/dashboard/jobs')}>Cancel</Button>
        </div>
      </form>
    </Card>
  );
}
