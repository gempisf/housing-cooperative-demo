import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Check } from 'lucide-react';
import { projectTypeLabels } from '@/data/projects';
import { siteConfig } from '@/data/siteConfig';
import { projectsApi } from '@/services/api';
import { useAsync } from '@/hooks/useAsync';
import { formatCurrency, formatNumber } from '@/utils/format';
import { cn } from '@/utils/cn';
import { Seo } from '@/components/ui/Seo';
import { PageHero } from '@/components/ui/PageHero';
import { Button } from '@/components/ui/Button';

import { SmartImage } from '@/components/ui/SmartImage';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { ProgressBar } from '@/components/ui/ProgressBar';

import { ErrorState, LoadingState } from '@/components/ui/StateBlocks';
import { ProjectCard } from '@/components/cards/ProjectCard';

const copy = siteConfig.pages.projectDetails;
const L = copy.labels;

export default function ProjectDetailsPage() {
  const { slug = '' } = useParams<{ slug: string }>();
  const {
    data: project,
    loading,
    error,
  } = useAsync(() => projectsApi.bySlug(slug), [slug], projectsApi.snapshot?.bySlug(slug));
  const { data: all } = useAsync(projectsApi.list, [], projectsApi.snapshot?.list);
  const [active, setActive] = useState(0);

  useEffect(() => setActive(0), [slug]);

  if (loading) return <LoadingState />;
  if (error) return <ErrorState />;

  if (!project) {
    return (
      <div className="container-page py-24 text-center">
        <Seo title={copy.notFound.title} description={copy.notFound.text} noIndex />
        <h1 className="text-3xl">{copy.notFound.title}</h1>
        <p className="mt-3 text-muted">{copy.notFound.text}</p>
        <Button to="/projects" className="mt-6">
          {copy.notFound.cta}
        </Button>
      </div>
    );
  }

  const related = (all ?? []).filter((p) => p.id !== project.id).slice(0, 3);
  const facts = [
    { label: L.location, value: `${project.city} – ${project.district}` },
    { label: L.type, value: projectTypeLabels[project.type] },
    { label: L.delivery, value: project.delivery },
    { label: L.totalUnits, value: formatNumber(project.totalUnits) },
  ];

  return (
    <>
      <Seo title={project.name} description={project.summary} image={project.image} />
      <PageHero
        title={project.name}
        subtitle={project.summary}
        crumbs={[{ label: siteConfig.pages.projects.hero.title, to: '/projects' }, { label: project.name }]}
      />

      <div className="container-page grid gap-10 py-12 lg:grid-cols-[1fr_340px] lg:py-16">
        <div className="min-w-0">
          {/* Gallery */}
          <section aria-label={L.gallery}>
            <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-mist-100">
              <div
                key={active}

                className="absolute inset-0"
              >
                <SmartImage
                  src={project.gallery[active]}
                  alt={`${project.name} – ${active + 1}`}
                  priority
                  sizes="(min-width:1024px) 760px, 100vw"
                  className="h-full w-full object-cover"
                />
              </div>

              <StatusBadge status={project.status} className="absolute start-4 top-4" />
            </div>
            <p className="mt-2 text-sm text-muted">تصوّرات معمارية توضيحية للمشروع الافتراضي</p>
            <ul className="mt-3 grid grid-cols-3 gap-3">
              {project.gallery.map((img, i) => (
                <li key={img}>
                  <button
                    type="button"
                    aria-label={`${L.photoOf} ${i + 1}`}
                    aria-pressed={active === i}
                    onClick={() => setActive(i)}
                    className={cn(
                      'block aspect-[16/10] w-full overflow-hidden rounded-lg ring-2 ring-offset-2 transition',
                      active === i ? 'ring-brand-700' : 'opacity-70 ring-transparent hover:opacity-100',
                    )}
                  >
                    <SmartImage src={img} alt="" sizes="200px" className="h-full w-full object-cover" />
                  </button>
                </li>
              ))}
            </ul>
          </section>

          {/* Key facts */}
          <dl className="mt-10 grid gap-px overflow-hidden rounded-xl border border-mist-200 bg-mist-200 sm:grid-cols-2">
            {facts.map((f) => (
              <div key={f.label} className="bg-white p-5">
                <dt className="text-sm text-muted">{f.label}</dt>
                <dd className="font-display font-bold text-brand-950">{f.value}</dd>
              </div>
            ))}
          </dl>

          {/* Description */}
          <section data-reveal className="mt-12">
            <h2 className="text-2xl">{L.about}</h2>
            <div className="mt-4 space-y-4 text-[17px] leading-9 text-muted">
              {project.description.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <h3 className="mt-8 text-lg">{L.features}</h3>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {project.features.map((f) => (
                <li key={f} className="flex items-center gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-100 text-brand-800">
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  {f}
                </li>
              ))}
            </ul>
          </section>

          {/* Units */}
          <section data-reveal className="mt-12">
            <h2 className="text-2xl">{L.units}</h2>
            {project.availableUnits === 0 && <p className="mt-3 text-muted">{L.noUnits}</p>}
            <ul className="mt-5 grid gap-4 sm:grid-cols-2">
              {project.unitTypes.map((u) => (
                <li key={u.id} className="rounded-xl border border-mist-200 p-5">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-lg">{u.name}</h3>
                    <span
                      className={cn(
                        'rounded px-3 py-0.5 text-sm font-semibold',
                        u.available > 0 ? 'bg-brand-100 text-brand-900' : 'bg-mist-100 text-muted',
                      )}
                    >
                      {L.availableOf} {formatNumber(u.available)} من {formatNumber(u.total)}
                    </span>
                  </div>
                  <ProgressBar
                    value={u.total ? ((u.total - u.available) / u.total) * 100 : 0}
                    label={'نسبة الوحدات المحجوزة في ' + u.name}
                    className="mt-4"
                  />
                  <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
                    <div>
                      <dt className="text-muted">{L.area}</dt>
                      <dd className="font-semibold">
                        {formatNumber(u.area)} {L.areaUnit}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-muted">{L.bedrooms}</dt>
                      <dd className="font-semibold">{formatNumber(u.bedrooms)}</dd>
                    </div>
                  </dl>
                  {u.startingPrice !== undefined && (
                    <p className="mt-4 border-t border-mist-100 pt-4 text-sm text-muted">
                      {L.startingFrom}{' '}
                      <span className="font-display text-lg font-bold text-brand-900">
                        {formatCurrency(u.startingPrice)}
                      </span>
                    </p>
                  )}
                </li>
              ))}
            </ul>
            <p className="mt-3 text-sm text-muted">{L.priceNote}</p>
          </section>

          <section data-reveal className="mt-12">
            <h2 className="mb-4 text-2xl">{L.map}</h2>
            <p>{project.address} (موقع افتراضي)</p>
          </section>
        </div>

        {/* Sidebar */}
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-xl border border-mist-200 p-6">
            <div className="flex items-center justify-between">
              <span className="text-muted">{L.progress}</span>
              <span className="font-display text-2xl font-extrabold text-brand-900">
                {formatNumber(project.progress)}%
              </span>
            </div>
            <ProgressBar value={project.progress} label={`${L.progress}: ${project.name}`} className="mt-3" />
            <div className="mt-5 flex items-center justify-between border-t border-mist-100 pt-5">
              <span className="text-muted">{L.availableUnits}</span>
              <span className="font-display text-xl font-bold">{formatNumber(project.availableUnits)}</span>
            </div>
          </div>
          <div className="mt-4 rounded-xl bg-brand-900 p-6 text-white">
            <h2 className="text-xl text-white">{siteConfig.pages.projectDetails.sidebar.title}</h2>
            <p className="mt-2 leading-7 text-brand-100/80">{copy.sidebar.text}</p>
            <div className="mt-5 flex flex-col gap-3">
              <Button to="/membership" variant="light" arrow>
                {copy.sidebar.apply}
              </Button>
              <Button to="/contact" variant="outlineLight">
                {copy.sidebar.contact}
              </Button>
            </div>
          </div>
        </aside>
      </div>

      {related.length > 0 && (
        <section className="bg-mist-50 py-16">
          <div className="container-page">
            <h2 className="text-2xl">{copy.related}</h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p) => (
                <ProjectCard key={p.id} project={p} />
              ))}
            </div>
            <p className="mt-8">
              <Link
                to="/projects"
                className="font-semibold text-brand-700 underline-offset-4 hover:underline"
              >
                {siteConfig.ui.viewAll}
              </Link>
            </p>
          </div>
        </section>
      )}
    </>
  );
}
