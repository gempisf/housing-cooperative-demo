import { Link } from 'react-router-dom';
import { siteConfig } from '@/data/siteConfig';
import { cn } from '@/utils/cn';

/** Arch mark + association name. Replace the SVG with the official logo when available. */
export function Logo({ light, className }: { light?: boolean; className?: string }) {
  return (
    <Link to="/" className={cn('group inline-flex items-center gap-3', className)} aria-label={siteConfig.name}>
      <span
        className={cn(
          'flex h-11 w-11 items-center justify-center rounded-lg transition-colors',
          light ? 'bg-white text-brand-900' : 'bg-brand-900 text-white group-hover:bg-brand-700',
        )}
      >
        <svg viewBox="0 0 32 32" className="h-6 w-6" fill="none" aria-hidden="true">
          <path d="M7 26V15a9 9 0 0 1 18 0v11" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M12 26v-7a4 4 0 0 1 8 0v7" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      </span>
      <span className="leading-tight">
        <span className={cn('block font-display text-lg font-extrabold', light ? 'text-white' : 'text-brand-950')}>
          {siteConfig.shortName}
        </span>
        <span className={cn('block text-xs', light ? 'text-brand-200' : 'text-muted')}>للإسكان التعاوني</span>
      </span>
    </Link>
  );
}
