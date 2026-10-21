'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { canGoBackInApp } from '@/lib/navigationHistory';
import { cn } from '@/lib/utils';

const classes =
  'group inline-flex items-center gap-2 rounded-full border border-fg/10 bg-fg/5 px-4 py-2 text-sm font-medium text-fg/70 transition-[background-color,border-color,color,transform] duration-300 ease-out-expo hover:border-fg/20 hover:bg-fg/[0.08] hover:text-fg active:scale-95';

// With `href` it always goes there. Otherwise it returns to the previous page in the app, or to
// `fallbackHref` when the page was opened from outside (a shared link or a new tab).
export function BackButton({ href, fallbackHref = '/', label = 'Back', className }) {
  const router = useRouter();
  const content = (
    <>
      <ArrowLeft className='h-4 w-4 transition-transform duration-300 ease-out-expo group-hover:-translate-x-0.5' />
      {label}
    </>
  );

  if (href) {
    return <Link href={href} className={cn(classes, className)}>{content}</Link>;
  }

  return (
    <button
      type='button'
      onClick={() => (canGoBackInApp() ? router.back() : router.push(fallbackHref))}
      className={cn(classes, className)}
    >
      {content}
    </button>
  );
}
