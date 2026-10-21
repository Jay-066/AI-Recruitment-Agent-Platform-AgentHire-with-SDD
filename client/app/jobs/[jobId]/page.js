'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import {
  ArrowRight,
  Bot,
  Briefcase,
  Building2,
  CalendarDays,
  Check,
  Clock,
  Copy,
  FileText,
  Globe,
  MapPin,
  Megaphone,
  UserCheck,
  Users,
  Wallet
} from 'lucide-react';
import { apiFetch } from '@/lib/api';
import { formatDate } from '@/lib/utils';
import useAppStore from '@/store/useAppStore';
import { BackButton } from '@/components/BackButton';
import { Alert, Badge, Button, Card, Skeleton } from '@/components/ui';

const hiringSteps = [
  { icon: FileText, title: 'Apply in minutes', text: 'Upload your resume with your contact details. No account needed.' },
  { icon: Bot, title: 'AI screening', text: "Agents read your resume and match it against this role's written hiring spec." },
  { icon: UserCheck, title: 'Recruiter review', text: 'A recruiter personally reviews every shortlisted application.' },
  { icon: Users, title: 'Interviews', text: 'Shortlisted candidates are invited to interview rounds for the role.' }
];

function Section({ title, children }) {
  return (
    <section className='border-t border-fg/10 pt-6 first:border-t-0 first:pt-0'>
      <h2 className='text-lg font-semibold text-fg'>{title}</h2>
      <div className='mt-3'>{children}</div>
    </section>
  );
}

function CheckList({ items }) {
  return (
    <ul className='space-y-2.5'>
      {items.map((item) => (
        <li key={item} className='flex gap-3 text-[15px] leading-7 text-fg/75'>
          <span className='mt-1.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-emerald-500/15 text-emerald-700 dark:text-emerald-200'>
            <Check className='h-3.5 w-3.5' />
          </span>
          {item}
        </li>
      ))}
    </ul>
  );
}

function CopyLinkButton() {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (_error) {
      setCopied(false);
    }
  }

  return (
    <Button type='button' variant='secondary' className='w-full' onClick={copy}>
      {copied ? <Check className='mr-2 h-4 w-4' /> : <Copy className='mr-2 h-4 w-4' />}
      {copied ? 'Link copied' : 'Copy job link'}
    </Button>
  );
}

export default function JobDetailsPage() {
  const params = useParams();
  const token = useAppStore((state) => state.token);
  const [job, setJob] = useState(null);
  const [error, setError] = useState('');
  const applyHref = `/jobs/${params.jobId}/apply`;
  // Recruiters usually arrive from the dashboard; candidates from a shared link.
  const fallbackHref = token ? '/dashboard/jobs' : '/';

  useEffect(() => {
    apiFetch(`/jobs/${params.jobId}`)
      .then((data) => setJob(data.job))
      .catch((requestError) => setError(requestError.message));
  }, [params.jobId]);

  if (error) {
    return (
      <main className='px-4 py-10 text-fg md:px-6'>
        <div className='mx-auto max-w-3xl space-y-6'>
          <BackButton fallbackHref={fallbackHref} />
          <Alert className='rounded-[28px] p-6'>{error}</Alert>
        </div>
      </main>
    );
  }

  const facts = job
    ? [
        job.location && { icon: MapPin, label: job.location },
        job.work_mode && { icon: Building2, label: job.work_mode },
        job.employment_type && { icon: Clock, label: job.employment_type },
        { icon: Briefcase, label: `${job.min_experience || 0}+ years of experience` },
        job.compensation && { icon: Wallet, label: job.compensation },
        { icon: CalendarDays, label: `Posted ${formatDate(job.created_at)}` }
      ].filter(Boolean)
    : [];

  return (
    <main className='px-4 py-10 md:px-6 md:py-12'>
      <div className='mx-auto max-w-6xl'>
        <BackButton fallbackHref={fallbackHref} />

        <header className='mt-6 animate-fadeUp'>
          <Badge tone='success'>Now hiring</Badge>
          {job ? (
            <>
              <h1 className='mt-4 text-4xl font-semibold leading-tight text-fg md:text-5xl'>{job.title}</h1>
              <ul className='mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-fg/65'>
                {facts.map(({ icon: Icon, label }) => (
                  <li key={label} className='inline-flex items-center gap-1.5'>
                    <Icon className='h-4 w-4 text-fg/40' />
                    {label}
                  </li>
                ))}
              </ul>
              <Link href={applyHref} className='mt-6 inline-block rounded-2xl lg:hidden'>
                <Button className='px-6 py-3 text-base'>
                  Apply now <ArrowRight className='ml-2 h-4 w-4 transition-transform duration-300 ease-out-expo group-hover:translate-x-1' />
                </Button>
              </Link>
            </>
          ) : (
            <div className='mt-4 space-y-3'>
              <Skeleton className='h-11 w-80 max-w-full' />
              <Skeleton className='h-4 w-[28rem] max-w-full' />
            </div>
          )}
        </header>

        <div className='mt-8 grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-start'>
          <Card className='animate-fadeUp space-y-6 p-6 [animation-delay:100ms] md:p-8'>
            {job ? (
              <>
                <Section title='About the role'>
                  <p className='text-[15px] leading-7 text-fg/75'>{job.description}</p>
                </Section>

                {job.responsibilities?.length ? (
                  <Section title="What you'll do">
                    <CheckList items={job.responsibilities} />
                  </Section>
                ) : null}

                <Section title="What you'll need">
                  <p className='text-[15px] leading-7 text-fg/75'>
                    At least {job.min_experience || 0} {job.min_experience === 1 ? 'year' : 'years'} of professional experience, with hands-on skill in:
                  </p>
                  <div className='mt-3 flex flex-wrap gap-2'>
                    {(job.required_skills || []).map((skill) => <Badge key={skill} tone='info'>{skill}</Badge>)}
                  </div>
                </Section>

                {job.preferred_skills?.length ? (
                  <Section title='Nice to have'>
                    <div className='flex flex-wrap gap-2'>
                      {job.preferred_skills.map((skill) => <Badge key={skill}>{skill}</Badge>)}
                    </div>
                  </Section>
                ) : null}

                {job.benefits?.length || job.compensation ? (
                  <Section title='What we offer'>
                    {job.compensation ? (
                      <p className='mb-3 text-[15px] leading-7 text-fg/75'>
                        Compensation: <span className='font-semibold text-fg'>{job.compensation}</span>
                      </p>
                    ) : null}
                    {job.benefits?.length ? <CheckList items={job.benefits} /> : null}
                  </Section>
                ) : null}

                <Section title='How hiring works'>
                  <ol className='grid grid-cols-1 gap-3 sm:grid-cols-2'>
                    {hiringSteps.map((step, index) => {
                      const Icon = step.icon;
                      return (
                        <li key={step.title} className='rounded-2xl border border-fg/10 bg-fg/[0.03] p-4'>
                          <div className='flex items-center gap-2'>
                            <span className='flex h-7 w-7 items-center justify-center rounded-lg bg-fg text-xs font-semibold text-bg'>{index + 1}</span>
                            <Icon className='h-4 w-4 text-fg/45' />
                            <span className='font-medium text-fg'>{step.title}</span>
                          </div>
                          <p className='mt-2 text-sm leading-6 text-fg/60'>{step.text}</p>
                        </li>
                      );
                    })}
                  </ol>
                </Section>
              </>
            ) : (
              <div className='space-y-3'>
                <Skeleton className='h-5 w-40' />
                <Skeleton className='h-4 w-full' />
                <Skeleton className='h-4 w-5/6' />
                <Skeleton className='mt-6 h-5 w-48' />
                <Skeleton className='h-4 w-2/3' />
                <Skeleton className='h-4 w-3/4' />
              </div>
            )}
          </Card>

          <aside className='animate-fadeUp space-y-4 [animation-delay:180ms] lg:sticky lg:top-24'>
            <Card className='relative overflow-hidden'>
              <div className='absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(123,170,247,0.18),transparent_45%),radial-gradient(circle_at_bottom_left,rgba(142,230,168,0.16),transparent_45%)]' />
              <div className='relative'>
                <h2 className='text-xl font-semibold text-fg'>Interested in this role?</h2>
                <p className='mt-2 text-sm leading-6 text-fg/65'>Apply in about two minutes. All you need is your resume.</p>
                <Link href={applyHref} className='mt-5 block rounded-2xl'>
                  <Button className='w-full py-3 text-base'>
                    Apply now <ArrowRight className='ml-2 h-4 w-4 transition-transform duration-300 ease-out-expo group-hover:translate-x-1' />
                  </Button>
                </Link>
                <p className='mt-3 text-xs leading-5 text-fg/50'>Every application is screened against the same written hiring spec.</p>
              </div>
            </Card>

            <Card>
              <p className='text-xs font-semibold uppercase tracking-[0.22em] text-fg/45'>Where this job is posted</p>
              <ul className='mt-4 space-y-2'>
                <li className='flex items-center justify-between gap-3 rounded-2xl border border-fg/10 bg-fg/[0.03] px-3.5 py-2.5'>
                  <span className='flex items-center gap-2.5 text-sm font-medium text-fg'>
                    <Globe className='h-4 w-4 text-sky-600 dark:text-sky-300' />
                    Careers page
                  </span>
                  <Badge tone='info'>This page</Badge>
                </li>
                {(job?.posted_on || []).map((channel) => (
                  <li key={channel} className='flex items-center gap-2.5 rounded-2xl border border-fg/10 bg-fg/[0.03] px-3.5 py-2.5 text-sm font-medium text-fg'>
                    <Megaphone className='h-4 w-4 text-fg/45' />
                    {channel}
                  </li>
                ))}
              </ul>
              {job ? (
                <p className='mt-4 text-sm text-fg/55'>
                  Posted on {formatDate(job.created_at)}
                  {job.posted_on?.length ? ` · listed on ${job.posted_on.length + 1} channels` : ''}
                </p>
              ) : null}
              <div className='mt-4'>
                <CopyLinkButton />
              </div>
            </Card>
          </aside>
        </div>
      </div>
    </main>
  );
}
