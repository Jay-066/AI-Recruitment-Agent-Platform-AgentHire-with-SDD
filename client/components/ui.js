import Link from 'next/link';
import { cn } from '@/lib/utils';

export function Button({ className, variant = 'primary', ...props }) {
  const variants = {
    primary: 'bg-white text-slate-950 hover:bg-white/90 shadow-glow',
    secondary: 'bg-white/10 text-white hover:bg-white/15 border border-white/10',
    ghost: 'bg-transparent text-white hover:bg-white/[0.08]'
  };

  return <button className={cn('inline-flex items-center justify-center rounded-2xl px-4 py-2.5 text-sm font-medium transition active:scale-[0.99] disabled:opacity-60', variants[variant], className)} {...props} />;
}

export function Input({ className, ...props }) {
  return <input className={cn('field-input', className)} {...props} />;
}

export function Textarea({ className, ...props }) {
  return <textarea className={cn('field-textarea', className)} {...props} />;
}

export function Badge({ className, tone = 'neutral', children }) {
  const tones = {
    neutral: 'border-white/10 bg-white/[0.08] text-white/80',
    success: 'border-emerald-400/20 bg-emerald-400/10 text-emerald-200',
    danger: 'border-rose-400/20 bg-rose-400/10 text-rose-200',
    warn: 'border-amber-400/20 bg-amber-400/10 text-amber-100',
    info: 'border-sky-400/20 bg-sky-400/10 text-sky-100'
  };

  return <span className={cn('inline-flex items-center rounded-full border px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em]', tones[tone], className)}>{children}</span>;
}

export function Card({ className, children }) {
  return <div className={cn('glass-panel-strong rounded-[28px] p-5 md:p-6', className)}>{children}</div>;
}

export function SectionHeading({ eyebrow, title, description, action }) {
  return (
    <div className='mb-5 flex flex-col gap-4 md:flex-row md:items-end md:justify-between'>
      <div className='max-w-2xl'>
        {eyebrow ? <p className='mb-2 text-xs font-semibold uppercase tracking-[0.28em] text-white/45'>{eyebrow}</p> : null}
        <h2 className='text-2xl font-semibold text-white md:text-3xl'>{title}</h2>
        {description ? <p className='mt-2 max-w-2xl text-sm leading-6 text-white/60'>{description}</p> : null}
      </div>
      {action ? <div>{action}</div> : null}
    </div>
  );
}

export function StatCard({ label, value, hint, tone = 'neutral' }) {
  const accent = {
    neutral: 'from-white/12 to-white/4',
    success: 'from-emerald-400/20 to-white/4',
    info: 'from-sky-400/20 to-white/4',
    warn: 'from-amber-400/20 to-white/4'
  };

  return (
    <Card className={cn('bg-gradient-to-br', accent[tone])}>
      <p className='text-xs font-semibold uppercase tracking-[0.22em] text-white/45'>{label}</p>
      <div className='mt-3 flex items-end justify-between gap-4'>
        <div className='text-3xl font-semibold text-white'>{value}</div>
        {hint ? <div className='text-right text-xs text-white/50'>{hint}</div> : null}
      </div>
    </Card>
  );
}

export function NavLinkButton({ href, active, children }) {
  return (
    <Link
      href={href}
      className={cn(
        'rounded-2xl px-4 py-2 text-sm transition',
        active ? 'bg-white text-slate-950' : 'text-white/70 hover:bg-white/[0.08] hover:text-white'
      )}
    >
      {children}
    </Link>
  );
}


