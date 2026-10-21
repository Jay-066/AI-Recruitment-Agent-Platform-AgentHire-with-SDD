import { Skeleton, SkeletonCard } from '@/components/ui';

// Shown instantly while a dashboard tab loads.
export default function DashboardLoading() {
  return (
    <div className='space-y-6' aria-busy='true' aria-label='Loading'>
      <div className='space-y-3'>
        <Skeleton className='h-3 w-24' />
        <Skeleton className='h-8 w-72 max-w-full' />
        <Skeleton className='h-4 w-96 max-w-full' />
      </div>
      <div className='grid grid-cols-1 gap-4 md:grid-cols-2'>
        <SkeletonCard />
        <SkeletonCard />
      </div>
      <SkeletonCard />
    </div>
  );
}
