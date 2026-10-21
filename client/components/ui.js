import Link from 'next/link';
import { ArrowUpRight, Check, ChevronRight, UserCheck } from 'lucide-react';
import { StatDetails } from '@/components/StatDetails';
import { cn, initials } from '@/lib/utils';

export function Button({ className, variant = 'primary', ...props }) {
  const variants = {
    primary: 'btn-sheen bg-fg text-bg shadow-glow hover:bg-fg/90 hover:shadow-lift',
    secondary: 'border border-fg/10 bg-fg/10 text-fg hover:border-fg/20 hover:bg-fg/15',
    ghost: 'bg-transparent text-fg hover:bg-fg/[0.08]'
  };

  return (
    <button
      className={cn(
        'group relative inline-flex items-center justify-center overflow-hidden whitespace-nowrap rounded-2xl px-4 py-2.5 text-sm font-medium',
        'transition-[transform,background-color,border-color,box-shadow,color] duration-200 ease-out-expo',
        'hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.97] active:duration-75',
        'disabled:pointer-events-none disabled:opacity-60',
        variants[variant],
        className
      )}
      {...props}
    />
  );
}

export function Input({ className, ...props }) {
  return <input className={cn('field-input', className)} {...props} />;
}

export function Textarea({ className, ...props }) {
  return <textarea className={cn('field-textarea', className)} {...props} />;
}

export function Badge({ className, tone = 'neutral', children }) {
  const tones = {
    neutral: 'border-fg/10 bg-fg/[0.08] text-fg/80',
    success: 'border-emerald-500/25 bg-emerald-500/10 text-emerald-700 dark:border-emerald-400/20 dark:bg-emerald-400/10 dark:text-emerald-200',
    danger: 'border-rose-500/25 bg-rose-500/10 text-rose-700 dark:border-rose-400/20 dark:bg-rose-400/10 dark:text-rose-200',
    warn: 'border-amber-500/30 bg-amber-500/10 text-amber-800 dark:border-amber-400/20 dark:bg-amber-400/10 dark:text-amber-100',
    info: 'border-sky-500/25 bg-sky-500/10 text-sky-700 dark:border-sky-400/20 dark:bg-sky-400/10 dark:text-sky-100'
  };

  return <span className={cn('inline-flex items-center whitespace-nowrap rounded-full border px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] transition-colors', tones[tone], className)}>{children}</span>;
}

export function Card({ className, interactive = false, children }) {
  return (
    <div
      className={cn(
        'glass-panel-strong rounded-[28px] p-5 md:p-6',
        interactive && 'transition-[transform,box-shadow,border-color] duration-300 ease-out-expo hover:-translate-y-1 hover:border-fg/20 hover:shadow-lift',
        className
      )}
    >
      {children}
    </div>
  );
}

export function Alert({ tone = 'danger', className, children }) {
  const tones = {
    danger: 'border-rose-500/25 bg-rose-500/10 text-rose-700 dark:border-rose-400/20 dark:bg-rose-400/10 dark:text-rose-100',
    success: 'border-emerald-500/25 bg-emerald-500/10 text-emerald-800 dark:border-emerald-400/20 dark:bg-emerald-400/10 dark:text-emerald-100'
  };

  return (
    <div role={tone === 'danger' ? 'alert' : 'status'} className={cn('animate-fadeUp rounded-2xl border px-4 py-3 text-sm', tones[tone], className)}>
      {children}
    </div>
  );
}

export function Avatar({ name, className }) {
  return (
    <span
      aria-hidden='true'
      className={cn(
        'flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-sky-400/30 to-emerald-300/30 text-sm font-semibold text-fg',
        className
      )}
    >
      {initials(name)}
    </span>
  );
}

// Match score out of 100 as a single-hue meter; the number stays in text ink beside it.
export function ScoreMeter({ value, className }) {
  const score = Math.max(0, Math.min(100, Number(value) || 0));
  return (
    <div className={cn('flex items-center gap-3', className)}>
      <div
        role='meter'
        aria-label='Match score'
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={score}
        className='h-1.5 flex-1 overflow-hidden rounded-full bg-sky-500/15'
      >
        <div className='h-full rounded-full bg-sky-600 transition-[width] duration-700 ease-out-expo' style={{ width: `${score}%` }} />
      </div>
      <span className='w-8 text-right text-sm font-semibold tabular-nums text-fg'>{score}</span>
    </div>
  );
}

export function Skeleton({ className }) {
  return <span aria-hidden='true' className={cn('skeleton block', className)} />;
}

export function SkeletonCard({ className }) {
  return (
    <Card className={className}>
      <Skeleton className='h-5 w-1/3' />
      <Skeleton className='mt-4 h-3.5 w-2/3' />
      <Skeleton className='mt-2 h-3.5 w-1/2' />
    </Card>
  );
}

export function SectionHeading({ eyebrow, title, description, action }) {
  return (
    <div className='mb-5 flex flex-col gap-4 md:flex-row md:items-end md:justify-between'>
      <div className='max-w-2xl'>
        {eyebrow ? <p className='mb-2 text-xs font-semibold uppercase tracking-[0.28em] text-fg/45'>{eyebrow}</p> : null}
        <h2 className='text-2xl font-semibold text-fg md:text-3xl'>{title}</h2>
        {description ? <p className='mt-2 max-w-2xl text-sm leading-6 text-fg/60'>{description}</p> : null}
      </div>
      {action ? <div>{action}</div> : null}
    </div>
  );
}

const dotTones = {
  info: 'bg-sky-500',
  warn: 'bg-amber-500',
  success: 'bg-emerald-500',
  danger: 'bg-rose-500'
};

// marker: a step number, 'gate' (human checkpoint), 'check', or a status tone for a colored dot.
function DetailMarker({ marker }) {
  if (typeof marker === 'number') {
    return <span className='flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-fg text-[11px] font-semibold text-bg'>{marker}</span>;
  }
  if (marker === 'gate') {
    return (
      <span className='flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border border-amber-500/40 bg-amber-500/15 text-amber-700 dark:text-amber-200'>
        <UserCheck className='h-3.5 w-3.5' />
      </span>
    );
  }
  if (marker === 'check') {
    return (
      <span className='flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-emerald-500/15 text-emerald-700 dark:text-emerald-200'>
        <Check className='h-3.5 w-3.5' />
      </span>
    );
  }
  return (
    <span className='flex h-6 w-6 shrink-0 items-center justify-center'>
      <span className={cn('h-2.5 w-2.5 rounded-full ring-4 ring-fg/[0.06]', dotTones[marker])} />
    </span>
  );
}

// Every stat card shares one centered stack (label, value, hint) so a row of them lines up.
// Pass `value={null}` while loading to show a shimmer placeholder, `href` to make the whole card
// a link, or `details` ({ heading, items: [{ marker, title, text }], footnote }) to reveal a panel
// beside the card on hover, keyboard focus, or tap.
export function StatCard({ label, value, hint, tone = 'neutral', href, details }) {
  const accent = {
    neutral: '',
    success: 'bg-gradient-to-br from-emerald-400/20 to-transparent',
    info: 'bg-gradient-to-br from-sky-400/20 to-transparent',
    warn: 'bg-gradient-to-br from-amber-400/20 to-transparent'
  };
  // Word values like "Human-in-loop" step down a size so they stay on one line.
  const valueSize = typeof value === 'string' && value.length > 8 ? 'text-2xl' : 'text-3xl';

  const card = (
    <Card
      interactive={!details}
      className={cn(
        'relative flex h-full flex-col items-center justify-center text-center',
        accent[tone],
        details &&
          'transition-[transform,box-shadow,border-color] duration-300 ease-out-expo group-hover/stat:-translate-y-1 group-hover/stat:border-fg/20 group-hover/stat:shadow-lift group-focus/stat:-translate-y-1 group-focus/stat:border-fg/20'
      )}
    >
      {href ? (
        <ArrowUpRight className='absolute right-4 top-4 h-4 w-4 text-fg/30 transition-[transform,color] duration-300 ease-out-expo group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-fg' />
      ) : null}
      {details ? (
        // Points to where the panel opens: down on small screens, then right or left.
        <ChevronRight className='absolute right-4 top-4 h-4 w-4 rotate-90 text-fg/40 transition-[transform,color] duration-500 ease-spring group-hover/stat:text-fg group-focus/stat:text-fg md:rotate-0 md:group-data-[side=left]/stat:rotate-180' />
      ) : null}
      <p className='w-full truncate px-5 text-[11px] font-semibold uppercase tracking-[0.18em] text-fg/50'>{label}</p>
      {/* Fixed-height value line keeps labels and hints aligned whatever the value's size. */}
      <div className={cn('mt-3 flex h-9 items-center whitespace-nowrap font-semibold leading-none text-fg', valueSize)}>{value ?? <Skeleton className='h-8 w-14' />}</div>
      {hint ? <p className='mt-2 w-full truncate text-xs text-fg/50'>{hint}</p> : null}
    </Card>
  );

  if (href) {
    return (
      <Link href={href} className='group block h-full rounded-[28px]'>
        {card}
      </Link>
    );
  }

  if (!details) return card;

  return (
    <StatDetails
      id={`${label.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-details`}
      panel={
        <div className='rounded-[24px] border border-fg/10 bg-panel/95 p-4 shadow-lift'>
          <p className='text-[11px] font-semibold uppercase tracking-[0.22em] text-fg/45'>{details.heading}</p>
          <ul className='mt-3 space-y-2.5'>
            {details.items.map((item) => (
              <li key={item.title} className='flex gap-3'>
                <DetailMarker marker={item.marker} />
                <div className='min-w-0 pt-0.5'>
                  <div className={cn('text-sm font-medium leading-5', item.marker === 'gate' ? 'text-amber-700 dark:text-amber-200' : 'text-fg')}>{item.title}</div>
                  {item.text ? <div className='mt-0.5 text-xs leading-5 text-fg/55'>{item.text}</div> : null}
                </div>
              </li>
            ))}
          </ul>
          {details.footnote ? <p className='mt-3 border-t border-fg/10 pt-3 text-xs leading-5 text-fg/50'>{details.footnote}</p> : null}
        </div>
      }
    >
      {card}
    </StatDetails>
  );
}
