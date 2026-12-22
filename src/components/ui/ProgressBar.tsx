import { cn } from '@/utils/cn';

interface ProgressBarProps {
  value: number;
  label: string;
  light?: boolean;
  className?: string;
}

/** Accessible progress bar (0 - 100). */
export function ProgressBar({ value, label, light, className }: ProgressBarProps) {
  const safe = Math.min(100, Math.max(0, value));
  return (
    <div
      data-reveal
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={safe}
      className={cn(
        'h-1.5 w-full overflow-hidden rounded-full',
        light ? 'bg-white/20' : 'bg-mist-200',
        className,
      )}
    >
      <div
        className={cn('progress-fill h-full rounded-full', light ? 'bg-brand-300' : 'bg-brand-600')}
        style={{ transform: `scaleX(${safe / 100})` }}
      />
    </div>
  );
}
