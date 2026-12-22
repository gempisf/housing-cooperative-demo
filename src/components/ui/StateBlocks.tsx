import { AlertCircle, Loader2, SearchX } from 'lucide-react';
import type { ReactNode } from 'react';
import { siteConfig } from '@/data/siteConfig';

export function LoadingState({ label = siteConfig.ui.loading }: { label?: string }) {
  return (
    <div data-loading role="status" className="flex items-center justify-center gap-3 py-20 text-muted">
      <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
      <span>{label}</span>
    </div>
  );
}

export function ErrorState({ message = siteConfig.ui.loadError }: { message?: string }) {
  return (
    <div role="alert" className="mx-auto max-w-md py-20 text-center">
      <AlertCircle className="mx-auto h-9 w-9 text-red-600" aria-hidden="true" />
      <p className="mt-4 text-muted">{message}</p>
      <button
        type="button"
        onClick={() => window.location.reload()}
        className="mt-5 rounded-lg px-4 py-2 font-semibold text-brand-800 ring-1 ring-inset ring-brand-200 hover:bg-brand-50"
      >
        {siteConfig.ui.retry}
      </button>
    </div>
  );
}

export function EmptyState({ title, text, action }: { title: string; text: string; action?: ReactNode }) {
  return (
    <div className="mx-auto max-w-md py-16 text-center">
      <SearchX className="mx-auto h-10 w-10 text-brand-400" aria-hidden="true" />
      <h2 className="mt-4 text-xl">{title}</h2>
      <p className="mt-2 text-muted">{text}</p>
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}
