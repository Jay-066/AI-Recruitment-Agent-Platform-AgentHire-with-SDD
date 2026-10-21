'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';

const HEADER_CLEARANCE = 88; // sticky site header plus breathing room
const VIEWPORT_MARGIN = 16;

// Wraps a card and reveals `panel` on hover, keyboard focus, or tap. From md up the panel opens
// beside the card, on whichever side has room, and is shifted vertically to stay inside the
// viewport; on small screens it opens below the card. The chosen side is exposed as
// `data-side` so the card can point its chevron the same way.
export function StatDetails({ id, panel, children }) {
  const wrapperRef = useRef(null);
  const panelRef = useRef(null);
  const [top, setTop] = useState(0);
  const [side, setSide] = useState('right');

  const place = useCallback(() => {
    const wrapper = wrapperRef.current;
    const panelElement = panelRef.current;
    if (!wrapper || !panelElement || !window.matchMedia('(min-width: 768px)').matches) return;

    const rect = wrapper.getBoundingClientRect();
    const spaceRight = window.innerWidth - rect.right;
    setSide(spaceRight >= panelElement.offsetWidth || spaceRight >= rect.left ? 'right' : 'left');

    const maxTop = Math.max(window.innerHeight - VIEWPORT_MARGIN - panelElement.offsetHeight, HEADER_CLEARANCE);
    setTop(Math.min(Math.max(rect.top, HEADER_CLEARANCE), maxTop) - rect.top);
  }, []);

  // Pick the side up front (and on resize) so the card's chevron points the right way before hover.
  useEffect(() => {
    place();
    window.addEventListener('resize', place);
    return () => window.removeEventListener('resize', place);
  }, [place]);

  return (
    <div
      ref={wrapperRef}
      tabIndex={0}
      aria-describedby={id}
      data-side={side}
      onPointerEnter={place}
      onFocus={place}
      className='group/stat relative h-full rounded-[28px] outline-none hover:z-20 focus:z-20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent2/80'
    >
      {children}
      {/* Read-only like a tooltip: pointer events pass through, so an open panel never blocks
          hovering the neighbouring card it overlaps. */}
      <div
        ref={panelRef}
        id={id}
        style={{ '--panel-top': `${top}px` }}
        className={cn(
          'pointer-events-none absolute inset-x-0 top-full translate-y-2 pt-3 opacity-0 transition-[opacity,transform] duration-300 ease-out-expo',
          'md:top-[var(--panel-top)] md:w-[22rem] md:translate-y-0 md:pt-0',
          side === 'left' ? 'md:left-auto md:right-full md:translate-x-2 md:pr-3' : 'md:left-full md:right-auto md:-translate-x-2 md:pl-3',
          'group-hover/stat:translate-x-0 group-hover/stat:translate-y-0 group-hover/stat:opacity-100',
          'group-focus/stat:translate-x-0 group-focus/stat:translate-y-0 group-focus/stat:opacity-100'
        )}
      >
        {panel}
      </div>
    </div>
  );
}
