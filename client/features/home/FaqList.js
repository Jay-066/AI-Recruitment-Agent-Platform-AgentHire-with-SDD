'use client';

import Link from 'next/link';
import { useId, useState } from 'react';
import { ArrowRight, Plus } from 'lucide-react';
import { cn } from '@/lib/utils';

// Accordion where each answer opens and closes on its own. Opening one never collapses another,
// so nothing above the clicked question changes height and the page doesn't shift.
export function FaqList({ items }) {
  const [openItems, setOpenItems] = useState(() => new Set([0]));
  const baseId = useId();

  function toggle(index) {
    setOpenItems((current) => {
      const next = new Set(current);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });
  }

  return (
    <div className='stagger space-y-3'>
      {items.map((item, index) => {
        const open = openItems.has(index);
        const buttonId = `${baseId}-question-${index}`;
        const panelId = `${baseId}-answer-${index}`;

        return (
          <div
            key={item.question}
            className={cn(
              'rounded-[24px] border transition-[background-color,border-color,box-shadow] duration-300',
              open ? 'border-fg/15 bg-panel/95 shadow-glow' : 'border-fg/10 bg-fg/[0.03] hover:border-fg/20 hover:bg-fg/[0.06]'
            )}
          >
            <h3>
              <button
                id={buttonId}
                type='button'
                aria-expanded={open}
                aria-controls={panelId}
                onClick={() => toggle(index)}
                className='group flex w-full items-center justify-between gap-4 rounded-[24px] px-5 py-4 text-left md:px-6 md:py-5'
              >
                <span className='text-base font-semibold tracking-tight text-fg md:text-lg'>{item.question}</span>
                <span
                  className={cn(
                    'flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-fg/10 transition-[transform,background-color,color] duration-500 ease-spring',
                    open ? 'rotate-45 bg-fg text-bg' : 'text-fg/60 group-hover:scale-110 group-hover:text-fg'
                  )}
                >
                  <Plus className='h-4 w-4' />
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role='region'
              aria-labelledby={buttonId}
              inert={!open}
              className={cn(
                'grid transition-[grid-template-rows,opacity] duration-500 ease-out-expo',
                open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
              )}
            >
              <div className='overflow-hidden'>
                <div className='px-5 pb-5 md:px-6'>
                  <p className='text-sm leading-7 text-fg/65 md:text-[15px]'>{item.answer}</p>
                  {item.link ? (
                    <Link
                      href={item.link.href}
                      className='group/link mt-3 inline-flex items-center gap-1.5 rounded-lg text-sm font-medium text-sky-700 transition-colors hover:text-sky-900 dark:text-sky-300 dark:hover:text-sky-100'
                    >
                      {item.link.label}
                      <ArrowRight className='h-4 w-4 transition-transform duration-300 ease-out-expo group-hover/link:translate-x-1' />
                    </Link>
                  ) : null}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
