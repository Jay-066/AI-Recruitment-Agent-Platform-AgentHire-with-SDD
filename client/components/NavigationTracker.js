'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { markInAppNavigation } from '@/lib/navigationHistory';

// Records the first client-side route change so BackButton knows history stays inside the app.
export function NavigationTracker() {
  const pathname = usePathname();
  const initialPathname = useRef(pathname);

  useEffect(() => {
    if (pathname !== initialPathname.current) markInAppNavigation();
  }, [pathname]);

  return null;
}
