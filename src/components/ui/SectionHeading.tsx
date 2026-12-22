import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  /** Optional element placed at the opposite end (e.g. a "view all" button) */
  action?: ReactNode;
  light?: boolean;
  className?: string;
}

export function SectionHeading({ title, subtitle, action, light, className }: SectionHeadingProps) {
  return (
    <div data-reveal className={cn('flex flex-wrap items-end justify-between gap-x-8 gap-y-4', className)}>
      <div className="max-w-2xl">
        <h2 className={cn('text-2xl sm:text-3xl lg:text-[2.1rem]', light && 'text-white')}>{title}</h2>
        {subtitle && (
          <p className={cn('mt-3 text-[17px] leading-8', light ? 'text-brand-100/80' : 'text-muted')}>
            {subtitle}
          </p>
        )}
      </div>
      {action}
    </div>
  );
}
