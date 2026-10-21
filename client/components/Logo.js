import { cn } from '@/lib/utils';

// Brand mark: six agent nodes in a hexagon around a hire check mark.
// On hover the agent ring turns one step (60°) while the check stays put.
export function LogoMark({ className }) {
  return (
    <span
      className={cn(
        'relative flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-[14px] bg-gradient-to-br from-sky-400 to-emerald-300 shadow-glow',
        'transition-transform duration-500 ease-spring group-hover:scale-105',
        className
      )}
    >
      <span aria-hidden='true' className='absolute inset-0 bg-gradient-to-b from-white/35 to-transparent to-60%' />
      <svg viewBox='0 0 32 32' className='relative h-[74%] w-[74%]' fill='none' aria-hidden='true'>
        <g className='origin-center transition-transform duration-700 ease-spring [transform-box:view-box] group-hover:rotate-[60deg]'>
          <path d='M16 6l8.66 5v10L16 26l-8.66-5V11z' stroke='#04111f' strokeOpacity='0.5' strokeWidth='1.6' strokeLinejoin='round' />
          <g fill='#04111f'>
            <circle cx='24.66' cy='11' r='2.1' />
            <circle cx='24.66' cy='21' r='2.1' />
            <circle cx='16' cy='26' r='2.1' />
            <circle cx='7.34' cy='21' r='2.1' />
            <circle cx='7.34' cy='11' r='2.1' />
          </g>
          <circle cx='16' cy='6' r='2.5' fill='#fff' stroke='#04111f' strokeWidth='1.7' />
        </g>
        <path d='m11.8 16.2 3 3 5.6-6.3' stroke='#04111f' strokeWidth='2.6' strokeLinecap='round' strokeLinejoin='round' />
      </svg>
    </span>
  );
}

export function Logo({ subtitle, subtitleClassName, markClassName }) {
  return (
    <span className='flex min-w-0 items-center gap-3'>
      <LogoMark className={markClassName} />
      <span className='min-w-0 leading-tight'>
        <span className='block truncate text-base font-semibold tracking-tight text-fg'>
          Agentic Hire{' '}
          <span className='bg-gradient-to-r from-sky-500 to-emerald-500 bg-clip-text text-transparent dark:from-sky-300 dark:to-emerald-200'>AI</span>
        </span>
        {subtitle ? (
          <span className={cn('mt-0.5 block truncate text-[11px] font-semibold uppercase tracking-[0.2em] text-fg/50', subtitleClassName)}>
            {subtitle}
          </span>
        ) : null}
      </span>
    </span>
  );
}
