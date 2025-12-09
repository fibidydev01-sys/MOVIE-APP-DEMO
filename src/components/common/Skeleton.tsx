// ============================================================
// SKELETON LOADING COMPONENTS
// ============================================================

import React from 'react';
import { cn } from '@/lib/utils';

interface SkeletonProps {
  className?: string;
}

export function Skeleton({ className }: SkeletonProps) {
  return <div className={cn('skeleton rounded bg-white/5', className)} />;
}

export function MovieCardSkeleton() {
  return (
    <div className="flex-shrink-0 w-[160px] md:w-[200px]">
      <Skeleton className="aspect-[2/3] rounded-md" />
      <Skeleton className="h-4 w-3/4 mt-2" />
      <Skeleton className="h-3 w-1/2 mt-1" />
    </div>
  );
}

export function HeroSkeleton() {
  return (
    <div className="relative h-[80vh] w-full">
      <Skeleton className="absolute inset-0" />
      <div className="absolute bottom-1/4 left-12 space-y-4">
        <Skeleton className="h-16 w-96" />
        <Skeleton className="h-6 w-[500px]" />
        <Skeleton className="h-6 w-[400px]" />
        <div className="flex gap-3 mt-6">
          <Skeleton className="h-12 w-32 rounded" />
          <Skeleton className="h-12 w-40 rounded" />
        </div>
      </div>
    </div>
  );
}

export function CategoryRowSkeleton() {
  return (
    <div className="px-4 md:px-12 mb-8">
      <Skeleton className="h-7 w-48 mb-4" />
      <div className="flex gap-2 overflow-hidden">
        {Array.from({ length: 7 }).map((_, i) => (
          <MovieCardSkeleton key={i} />
        ))}
      </div>
    </div>
  );
}

export function MovieGridSkeleton({ count = 20 }: { count?: number }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
      {Array.from({ length: count }).map((_, i) => (
        <MovieCardSkeleton key={i} />
      ))}
    </div>
  );
}

export function DetailSkeleton() {
  return (
    <div className="min-h-screen bg-[#141414]">
      <div className="relative h-[70vh] md:h-[80vh]">
        <Skeleton className="absolute inset-0" />
      </div>
      <div className="relative -mt-[40vh] px-4 md:px-12 pb-20">
        <div className="flex flex-col md:flex-row gap-8">
          <div className="flex-shrink-0 hidden md:block">
            <Skeleton className="w-72 aspect-[2/3] rounded-lg" />
          </div>
          <div className="flex-1 space-y-4">
            <Skeleton className="h-12 w-3/4" />
            <Skeleton className="h-6 w-1/2" />
            <div className="flex gap-4">
              <Skeleton className="h-8 w-24" />
              <Skeleton className="h-8 w-20" />
              <Skeleton className="h-8 w-16" />
            </div>
            <div className="flex gap-2">
              <Skeleton className="h-8 w-20 rounded-full" />
              <Skeleton className="h-8 w-24 rounded-full" />
              <Skeleton className="h-8 w-20 rounded-full" />
            </div>
            <div className="flex gap-3">
              <Skeleton className="h-12 w-32 rounded" />
              <Skeleton className="h-12 w-32 rounded" />
              <Skeleton className="h-12 w-12 rounded-full" />
            </div>
            <Skeleton className="h-24 w-full" />
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <Skeleton className="h-16" />
              <Skeleton className="h-16" />
              <Skeleton className="h-16" />
              <Skeleton className="h-16" />
            </div>
          </div>
        </div>
        <div className="mt-12">
          <Skeleton className="h-8 w-32 mb-4" />
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-4">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="text-center">
                <Skeleton className="w-20 h-20 rounded-full mx-auto mb-2" />
                <Skeleton className="h-4 w-16 mx-auto" />
                <Skeleton className="h-3 w-12 mx-auto mt-1" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}