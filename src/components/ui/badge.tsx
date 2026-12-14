import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const badgeVariants = cva(
  'inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold tracking-tight transition-colors',
  {
    variants: {
      variant: {
        default: 'bg-[var(--primary-container)] text-[var(--on-primary-container)]',
        cobalt:
          'bg-[var(--tone-cobalt-tint)] text-[var(--tone-cobalt-ink)] border border-[var(--border)]',
        jade: 'bg-[var(--tone-jade-tint)] text-[var(--tone-jade-ink)] border border-[var(--border)]',
        plum: 'bg-[var(--tone-plum-tint)] text-[var(--tone-plum-ink)] border border-[var(--border)]',
        navy: 'bg-[var(--tone-navy-tint)] text-[var(--tone-navy-ink)] border border-[var(--border)]',
        outline:
          'border border-[var(--border-strong)] text-[var(--text-muted)] bg-[var(--surface)]',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  },
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>, VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}
