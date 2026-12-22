import { projectStatusMeta } from '@/data/projects';
import type { ProjectStatus } from '@/types';
import { cn } from '@/utils/cn';

const tones = {
  success: 'bg-brand-700 text-white',
  info: 'bg-white text-brand-900 ring-1 ring-inset ring-brand-200',
  warning: 'bg-brand-100 text-brand-900',
  neutral: 'bg-mist-100 text-muted ring-1 ring-inset ring-mist-300',
};

export function StatusBadge({ status, className }: { status: ProjectStatus; className?: string }) {
  const meta = projectStatusMeta[status];
  return (
    <span
      className={cn(
        'inline-flex items-center rounded px-3 py-1 text-xs font-semibold',
        tones[meta.tone],
        className,
      )}
    >
      {meta.label}
    </span>
  );
}
