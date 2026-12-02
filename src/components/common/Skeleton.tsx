import React from 'react';
import { cn } from '../../utils/helpers';

export const Skeleton: React.FC<{ className?: string }> = ({ className }) => {
  return (
    <div
      className={cn(
        'animate-pulse bg-stone-200/80 rounded-md',
        className
      )}
    />
  );
};

export const BookCardSkeleton: React.FC = () => {
  return (
    <div className="bg-white rounded-xl border border-stone-200/80 p-4 flex flex-col space-y-3">
      {/* Cover Skeleton */}
      <Skeleton className="w-full aspect-[2/3] rounded-lg" />
      {/* Category */}
      <Skeleton className="h-3 w-1/3" />
      {/* Title */}
      <Skeleton className="h-4 w-5/6" />
      {/* Author */}
      <Skeleton className="h-3 w-1/2" />
      {/* Rating */}
      <Skeleton className="h-3 w-2/5" />
      {/* Price & Button */}
      <div className="flex items-center justify-between pt-2">
        <Skeleton className="h-5 w-16" />
        <Skeleton className="h-8 w-20 rounded-lg" />
      </div>
    </div>
  );
};

export const BookDetailsSkeleton: React.FC = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 animate-fade-in">
      <div className="md:col-span-5 flex flex-col space-y-4">
        <Skeleton className="w-full aspect-[2/3] rounded-2xl" />
        <div className="flex gap-3">
          <Skeleton className="w-20 h-24 rounded-lg" />
          <Skeleton className="w-20 h-24 rounded-lg" />
        </div>
      </div>
      <div className="md:col-span-7 flex flex-col space-y-4">
        <Skeleton className="h-4 w-28 rounded-full" />
        <Skeleton className="h-8 w-3/4" />
        <Skeleton className="h-4 w-1/3" />
        <Skeleton className="h-4 w-40" />
        <Skeleton className="h-10 w-32" />
        <Skeleton className="h-24 w-full" />
        <div className="grid grid-cols-2 gap-4 pt-4">
          <Skeleton className="h-14 rounded-xl" />
          <Skeleton className="h-14 rounded-xl" />
        </div>
        <Skeleton className="h-12 w-full rounded-xl pt-4" />
      </div>
    </div>
  );
};
