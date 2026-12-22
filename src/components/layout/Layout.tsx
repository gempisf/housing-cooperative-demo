import { Suspense } from 'react';
import { usePageMotion } from '@/hooks/usePageMotion';
import { Outlet } from 'react-router-dom';
import { Info } from 'lucide-react';
import { siteConfig } from '@/data/siteConfig';
import { LoadingState } from '@/components/ui/StateBlocks';
import { Header } from './Header';
import { Footer } from './Footer';

function DemoBanner() {
  if (!siteConfig.isDemo) return null;
  return (
    <div className="bg-brand-900 text-white">
      <p className="container-page flex items-center justify-center gap-2 py-2 text-center text-[13px] font-medium">
        <Info className="h-4 w-4 shrink-0" aria-hidden="true" />
        {siteConfig.demoBanner}
      </p>
    </div>
  );
}

/** App shell: skip link, demo banner, header, main area, footer. */
export function Layout() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-brand-900 focus:px-4 focus:py-2 focus:text-white"
      >
        {siteConfig.ui.skipToContent}
      </a>
      <DemoBanner />
      <Header />
      {/* Keep the boundary mounted so the router can retain the outgoing page while importing. */}
      <Suspense
        fallback={
          <main id="main" tabIndex={-1}>
            <LoadingState />
          </main>
        }
      >
        <RouteContent />
      </Suspense>
      <Footer />
    </>
  );
}

function RouteContent() {
  const { main, key } = usePageMotion();
  return (
    <main ref={main} key={key} id="main" tabIndex={-1} className="page min-h-[60vh] focus:outline-none">
      <Outlet />
    </main>
  );
}
