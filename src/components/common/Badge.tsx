import React from 'react';
import { cn } from '../../utils/helpers';

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'emerald' | 'amber' | 'blue' | 'rose' | 'stone' | 'purple' | 'outline';
  size?: 'sm' | 'md';
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'emerald',
  size = 'md',
  className,
  ...props
}) => {
  const baseStyles = 'inline-flex items-center font-medium rounded-full';

  const variants = {
    emerald: 'bg-emerald-100 text-emerald-800 border border-emerald-200/60',
    amber: 'bg-amber-100 text-amber-800 border border-amber-200/60',
    blue: 'bg-blue-100 text-blue-800 border border-blue-200/60',
    rose: 'bg-rose-100 text-rose-800 border border-rose-200/60',
    stone: 'bg-stone-100 text-stone-700 border border-stone-200',
    purple: 'bg-purple-100 text-purple-800 border border-purple-200/60',
    outline: 'bg-transparent text-stone-600 border border-stone-300',
  };

  const sizes = {
    sm: 'text-[10px] px-2 py-0.5',
    md: 'text-xs px-2.5 py-1',
  };

  return (
    <span className={cn(baseStyles, variants[variant], sizes[size], className)} {...props}>
      {children}
    </span>
  );
};
