import { Link } from 'react-router-dom';
import { ChevronLeft } from 'lucide-react';
import { siteConfig } from '@/data/siteConfig';

interface Crumb {
  label: string;
  to?: string;
}

interface PageHeroProps {
  title: string;
  subtitle?: string;
  crumbs?: Crumb[];
}

/** Shared page header used by all inner pages. */
export function PageHero({ title, subtitle, crumbs = [] }: PageHeroProps) {
  return (
    <section className="bg-mist-50 border-b border-mist-200">
      <div className="container-page py-8 sm:py-10">
        <nav aria-label={siteConfig.ui.breadcrumb} className="mb-5 text-sm text-brand-700">
          <ol className="flex flex-wrap items-center gap-1.5">
            <li>
              <Link to="/" className="hover:underline">
                {siteConfig.ui.home}
              </Link>
            </li>
            {crumbs.map((c) => (
              <li key={c.label} className="flex items-center gap-1.5">
                <ChevronLeft className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
                {c.to ? (
                  <Link to={c.to} className="hover:underline">
                    {c.label}
                  </Link>
                ) : (
                  <span aria-current="page" className="text-brand-950">
                    {c.label}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <h1 className="max-w-3xl text-3xl text-brand-950 sm:text-4xl lg:text-[42px]">{title}</h1>
        {subtitle && <p className="mt-4 max-w-2xl text-lg leading-8 text-muted">{subtitle}</p>}
      </div>
    </section>
  );
}
