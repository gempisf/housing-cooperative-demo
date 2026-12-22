import { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import { projectCities, projectStatusMeta, projectTypeLabels } from '@/data/projects';
import { siteConfig } from '@/data/siteConfig';
import { projectsApi } from '@/services/api';
import { useAsync } from '@/hooks/useAsync';
import { normalizeArabic } from '@/utils/arabic';
import { formatCount } from '@/utils/format';
import { cn } from '@/utils/cn';
import type { ProjectStatus, ProjectType } from '@/types';
import { Seo } from '@/components/ui/Seo';
import { PageHero } from '@/components/ui/PageHero';
import { Button } from '@/components/ui/Button';
import { EmptyState, ErrorState, LoadingState } from '@/components/ui/StateBlocks';
import { ProjectCard } from '@/components/cards/ProjectCard';

const copy = siteConfig.pages.projects;

const selectClass =
  'w-full rounded-lg border border-[#798b82] bg-white px-3 py-2.5 text-base hover:border-brand-400 focus:border-brand-600 focus:ring-2 focus:ring-brand-200';

export default function ProjectsPage() {
  const { data, loading, error } = useAsync(projectsApi.list, [], projectsApi.snapshot?.list);
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState<ProjectStatus | 'all'>('all');
  const [city, setCity] = useState('all');
  const [type, setType] = useState<ProjectType | 'all'>('all');

  const filtered = useMemo(() => {
    const q = normalizeArabic(query);
    return (data ?? []).filter((p) => {
      if (status !== 'all' && p.status !== status) return false;
      if (city !== 'all' && p.city !== city) return false;
      if (type !== 'all' && p.type !== type) return false;
      if (!q) return true;
      return normalizeArabic(`${p.name} ${p.city} ${p.district} ${p.summary}`).includes(q);
    });
  }, [data, query, status, city, type]);

  const results = formatCount(filtered.length, copy.resultsLabel);
  const dirty = query !== '' || status !== 'all' || city !== 'all' || type !== 'all';
  const reset = () => {
    setQuery('');
    setStatus('all');
    setCity('all');
    setType('all');
  };

  const statusOptions: { value: ProjectStatus | 'all'; label: string }[] = [
    { value: 'all', label: copy.filters.all },
    ...(Object.keys(projectStatusMeta) as ProjectStatus[]).map((s) => ({
      value: s,
      label: projectStatusMeta[s].label,
    })),
  ];

  return (
    <>
      <Seo title={copy.seo.title} description={copy.seo.description} />
      <PageHero title={copy.hero.title} subtitle={copy.hero.subtitle} crumbs={[{ label: copy.hero.title }]} />

      <section className="py-12 lg:py-16">
        <div className="container-page">
          {/* Filters */}
          <div role="search" className="rounded-xl border border-mist-200 bg-mist-50 p-4 sm:p-5">
            <div className="grid gap-4 lg:grid-cols-[1.4fr_1fr_1fr]">
              <div>
                <label htmlFor="project-search" className="mb-1.5 block text-sm font-semibold">
                  {copy.search.label}
                </label>
                <div className="relative">
                  <Search
                    className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
                    aria-hidden="true"
                  />
                  <input
                    id="project-search"
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder={copy.search.placeholder}
                    className={cn(selectClass, 'ps-10')}
                  />
                </div>
              </div>
              <div>
                <label htmlFor="project-city" className="mb-1.5 block text-sm font-semibold">
                  {copy.filters.city}
                </label>
                <select
                  id="project-city"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className={selectClass}
                >
                  <option value="all">{copy.filters.all}</option>
                  {projectCities.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="project-type" className="mb-1.5 block text-sm font-semibold">
                  {copy.filters.type}
                </label>
                <select
                  id="project-type"
                  value={type}
                  onChange={(e) => setType(e.target.value as ProjectType | 'all')}
                  className={selectClass}
                >
                  <option value="all">{copy.filters.all}</option>
                  {(Object.keys(projectTypeLabels) as ProjectType[]).map((t) => (
                    <option key={t} value={t}>
                      {projectTypeLabels[t]}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div
              className="mt-4 flex flex-wrap items-center gap-2"
              role="group"
              aria-label={copy.filters.status}
            >
              <span className="me-1 text-sm font-semibold">{copy.filters.status}:</span>
              {statusOptions.map((o) => (
                <button
                  key={o.value}
                  type="button"
                  aria-pressed={status === o.value}
                  onClick={() => setStatus(o.value)}
                  className={cn(
                    'rounded-full px-4 py-1.5 text-sm font-semibold transition-colors',
                    status === o.value
                      ? 'bg-brand-800 text-white'
                      : 'bg-white text-brand-900 ring-1 ring-inset ring-mist-300 hover:ring-brand-400',
                  )}
                >
                  {o.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6 flex min-h-11 items-center justify-between gap-4">
            {data && (
              <h2 aria-live="polite" aria-atomic="true" className="text-lg">
                {results.prefix && <span className="font-bold text-brand-900">{results.prefix}</span>}
                {results.label}
              </h2>
            )}
            {dirty && (
              <Button variant="ghost" size="sm" onClick={reset}>
                <X className="h-4 w-4" aria-hidden="true" />
                {copy.filters.reset}
              </Button>
            )}
          </div>

          {loading && <LoadingState />}
          {error && <ErrorState />}
          <div className="results" key={filtered.map((item) => item.id).join(',')}>
            {data && filtered.length > 0 && (
              <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {filtered.map((p) => (
                  <ProjectCard key={p.id} project={p} />
                ))}
              </div>
            )}
            {data && filtered.length === 0 && (
              <EmptyState
                title={copy.empty.title}
                text={copy.empty.text}
                action={
                  <Button variant="secondary" onClick={reset}>
                    {copy.filters.reset}
                  </Button>
                }
              />
            )}
          </div>
        </div>
      </section>
    </>
  );
}
