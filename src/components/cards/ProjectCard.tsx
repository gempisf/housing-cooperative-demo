import { Link } from 'react-router-dom';
import { ArrowLeft, MapPin } from 'lucide-react';
import type { Project } from '@/types';
import { projectTypeLabels } from '@/data/projects';
import { siteConfig } from '@/data/siteConfig';
import { SmartImage } from '@/components/ui/SmartImage';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { formatCount, formatNumber } from '@/utils/format';

/** Project summary card. Flat, bordered; the image zooms gently on hover. */
export function ProjectCard({ project }: { project: Project }) {
  const t = siteConfig.ui.card;
  const available = formatCount(project.availableUnits, t.available);
  return (
    <article
      data-reveal
      className="listing group relative flex h-full flex-col overflow-hidden rounded-xl border border-mist-200 bg-white hover:border-brand-400"
    >
      <div className="relative block aspect-[3/2] overflow-hidden bg-mist-100">
        <SmartImage
          src={project.image}
          alt={`${project.name}، ${project.city}`}
          sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
          className="h-full w-full object-cover listing-image"
        />
        <StatusBadge status={project.status} className="absolute start-3 top-3" />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="text-sm text-muted">{projectTypeLabels[project.type]}</p>
        <h3 className="mt-1 text-xl">
          <Link
            to={`/projects/${project.slug}`}
            className="transition-colors after:absolute after:inset-0 hover:text-brand-700"
          >
            {project.name}
          </Link>
        </h3>
        <p className="mt-1.5 flex items-center gap-1.5 text-sm text-muted">
          <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
          {project.city} – {project.district}
        </p>
        <p className="mt-3 leading-7 text-muted">{project.summary}</p>

        <div className="mt-auto pt-5">
          <div className="mb-2 flex items-center justify-between text-sm">
            <span className="text-muted">{t.progress}</span>
            <span className="font-semibold text-brand-900">{formatNumber(project.progress)}%</span>
          </div>
          <ProgressBar value={project.progress} label={`${t.progress}: ${project.name}`} />
          <div className="mt-4 flex items-center justify-between border-t border-mist-100 pt-4 text-sm">
            <span className="font-semibold text-brand-900">
              {available.prefix}
              {available.label}
            </span>
            <span className="flex items-center gap-1 font-semibold text-brand-700">
              {siteConfig.ui.viewDetails}
              <ArrowLeft className="h-4 w-4 forward-arrow" aria-hidden="true" />
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}
