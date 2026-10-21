'use client';

import { useEffect, useState } from 'react';
import { flushSync } from 'react-dom';
import { useTheme } from 'next-themes';
import { Monitor, Moon, Sun } from 'lucide-react';
import { cn } from '@/lib/utils';

const options = [
  { value: 'light', label: 'Light theme', icon: Sun },
  { value: 'dark', label: 'Dark theme', icon: Moon },
  { value: 'system', label: 'System theme', icon: Monitor }
];

function resolveTheme(value) {
  if (value !== 'system') return value;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export function ThemeToggle({ className }) {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  // The stored theme is only known on the client, so render the selection after mount.
  useEffect(() => setMounted(true), []);

  const activeIndex = mounted ? options.findIndex((option) => option.value === theme) : -1;

  function selectTheme(value, origin) {
    if (value === theme) return;

    const root = document.documentElement;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const colorsChange = resolveTheme(value) !== resolveTheme(theme || 'system');

    if (!document.startViewTransition || reduceMotion || !colorsChange) {
      setTheme(value);
      return;
    }

    // Reveal the new theme as a circle expanding from the clicked button.
    const rect = origin.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    root.style.setProperty('--reveal-x', `${x}px`);
    root.style.setProperty('--reveal-y', `${y}px`);
    root.style.setProperty('--reveal-r', `${Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y))}px`);
    root.classList.add('theme-reveal');

    const transition = document.startViewTransition(() => {
      flushSync(() => setTheme(value));
      // Apply the class synchronously so the transition snapshots the new theme.
      const resolved = resolveTheme(value);
      root.classList.toggle('dark', resolved === 'dark');
      root.classList.toggle('light', resolved === 'light');
      root.style.colorScheme = resolved;
    });
    transition.finished.finally(() => root.classList.remove('theme-reveal'));
  }

  function handleKeyDown(event) {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key];
    if (!step) return;
    event.preventDefault();
    const nextIndex = (Math.max(activeIndex, 0) + step + options.length) % options.length;
    const buttons = event.currentTarget.querySelectorAll('[role="radio"]');
    buttons[nextIndex].focus();
    selectTheme(options[nextIndex].value, buttons[nextIndex]);
  }

  return (
    <div
      role='radiogroup'
      aria-label='Color theme'
      onKeyDown={handleKeyDown}
      className={cn('relative inline-grid shrink-0 grid-cols-3 rounded-full border border-fg/10 bg-fg/5 p-1', className)}
    >
      {activeIndex >= 0 ? (
        <span
          aria-hidden='true'
          className='absolute left-1 top-1 h-8 w-8 animate-fadeIn rounded-full bg-fg shadow-glow transition-transform duration-500 ease-spring'
          style={{ transform: `translateX(${activeIndex * 100}%)` }}
        />
      ) : null}
      {options.map((option, index) => {
        const Icon = option.icon;
        const active = index === activeIndex;
        return (
          <button
            key={option.value}
            type='button'
            role='radio'
            aria-checked={active}
            aria-label={option.label}
            title={option.label}
            tabIndex={active || (activeIndex < 0 && index === 0) ? 0 : -1}
            onClick={(event) => selectTheme(option.value, event.currentTarget)}
            className={cn(
              'group relative z-10 flex h-8 w-8 items-center justify-center rounded-full transition-colors duration-300',
              active ? 'text-bg' : 'text-fg/55 hover:text-fg'
            )}
          >
            <Icon className='h-4 w-4 transition-transform duration-500 ease-spring group-hover:rotate-12 group-active:scale-90' />
          </button>
        );
      })}
    </div>
  );
}
