'use client';

import Link, { useLinkStatus } from 'next/link';
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';

// Reports whether the enclosing <Link> has a navigation in flight. Next.js clears it when the
// navigation completes, is superseded by another click, or is abandoned, so it can't go stale.
function LinkPending({ href, onChange }) {
  const { pending } = useLinkStatus();

  useEffect(() => {
    onChange(href, pending);
  }, [href, pending, onChange]);

  return null;
}

// Navigation list with a highlight pill that slides to the active item.
// The pill follows a tab as soon as its navigation starts, so tab changes feel immediate.
export function NavTabs({ items, activeHref, orientation = 'vertical', className }) {
  const containerRef = useRef(null);
  const [pendingHref, setPendingHref] = useState(null);
  const [indicator, setIndicator] = useState(null);
  const currentHref = pendingHref || activeHref;

  const handlePendingChange = useCallback((href, pending) => {
    setPendingHref((current) => (pending ? href : current === href ? null : current));
  }, []);

  useEffect(() => {
    setPendingHref(null);
  }, [activeHref]);

  useLayoutEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    function measure() {
      const active = container.querySelector('[data-active="true"]');
      setIndicator(
        active ? { x: active.offsetLeft, y: active.offsetTop, width: active.offsetWidth, height: active.offsetHeight } : null
      );
    }

    measure();

    // Horizontal tabs scroll sideways on small screens; keep the active one centered.
    const active = container.querySelector('[data-active="true"]');
    if (orientation === 'horizontal' && active) {
      container.scrollTo({ left: active.offsetLeft - (container.clientWidth - active.offsetWidth) / 2, behavior: 'smooth' });
    }

    const observer = new ResizeObserver(measure);
    observer.observe(container);
    return () => observer.disconnect();
  }, [currentHref, orientation]);

  return (
    <nav
      ref={containerRef}
      className={cn(
        'relative',
        orientation === 'vertical'
          ? 'flex flex-col gap-1'
          : 'flex gap-1 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden',
        className
      )}
    >
      {indicator ? (
        <span
          aria-hidden='true'
          className='pointer-events-none absolute left-0 top-0 animate-fadeIn rounded-2xl bg-fg shadow-glow transition-[transform,width,height] duration-500 ease-spring'
          style={{ width: indicator.width, height: indicator.height, transform: `translate(${indicator.x}px, ${indicator.y}px)` }}
        />
      ) : null}
      {items.map((item) => {
        const Icon = item.icon;
        const active = item.href === currentHref;
        return (
          <Link
            key={item.href}
            href={item.href}
            data-active={active}
            aria-current={item.href === activeHref ? 'page' : undefined}
            className={cn(
              'group relative z-10 flex shrink-0 items-center gap-3 whitespace-nowrap rounded-2xl px-4 text-sm font-medium transition-colors duration-300',
              orientation === 'vertical' ? 'py-3' : 'py-2.5',
              active ? 'text-bg' : 'text-fg/65 hover:bg-fg/[0.06] hover:text-fg'
            )}
          >
            {Icon ? (
              // Re-keyed when the tab becomes active so the icon plays its turn animation each time.
              <Icon
                key={active ? 'active' : 'idle'}
                className={cn('h-4 w-4 transition-transform duration-300 ease-spring', active ? 'animate-iconTurn' : 'group-hover:translate-x-0.5 group-hover:scale-110')}
              />
            ) : null}
            {item.label}
            <LinkPending href={item.href} onChange={handlePendingChange} />
          </Link>
        );
      })}
    </nav>
  );
}
