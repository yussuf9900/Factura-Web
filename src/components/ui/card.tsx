import * as React from 'react';
import { cn } from '@/lib/utils';

export function Card({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn('surface-card rounded-[22px] p-6 transition-colors', className)}
      {...props}
    />
  );
}
