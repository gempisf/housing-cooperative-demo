import { siteConfig } from '@/data/siteConfig';
import { membershipSteps } from '@/data/membership';
import { newsApi, projectsApi } from '@/services/api';
import { useAsync } from '@/hooks/useAsync';
import { Seo } from '@/components/ui/Seo';
import { Button } from '@/components/ui/Button';
import { SmartImage } from '@/components/ui/SmartImage';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ErrorState, LoadingState } from '@/components/ui/StateBlocks';
import { ProjectCard } from '@/components/cards/ProjectCard';
import { Link } from 'react-router-dom';
import { formatDate } from '@/utils/format';
const home = siteConfig.pages.home;
export default function HomePage() {
  return (
    <>
      <Seo description={home.seo.description} />
      <section className="bg-[#f4f2eb]">
        <div className="container-page grid items-center gap-7 py-8 md:grid-cols-[0.85fr_1.15fr] md:gap-10 md:py-12">
          <div>
            <p className="mb-4 flex items-center gap-3 font-semibold text-brand-700">
              <span className="h-0.5 w-9 bg-[#ae7746]" />
              دليل الإسكان التعاوني
            </p>
            <h1 className="text-[clamp(2rem,4vw,3.6rem)] leading-[1.35]">
              {siteConfig.shortName}
              <br />
              للإسكان التعاوني
            </h1>
            <p className="my-6 max-w-md text-lg leading-8 text-muted">
              تعرّف على المشاريع السكنية، وقارن بين مساحات الشقق وخطط التقسيط، واطّلع على شروط الانتساب إلى
              الجمعية.
            </p>
            <div className="flex flex-wrap gap-2 [&>a]:px-3 sm:[&>a]:px-5">
              <Button to="/projects" arrow>
                تصفّح المشاريع
              </Button>
              <Button to="/membership" variant="secondary">
                شروط العضوية
              </Button>
            </div>
          </div>
          <SmartImage
            src="/images/street.webp"
            alt="تصوّر لشارع سكني تحفّه مبانٍ حجرية وأشجار"
            priority
            sizes="(min-width:768px) 52vw,100vw"
            className="aspect-[3/2] w-full rounded object-cover"
          />
        </div>
      </section>
      <FeaturedProjects />
      <Process />
      <LatestNews />
    </>
  );
}
function FeaturedProjects() {
  const { data, loading, error } = useAsync(projectsApi.featured, [], projectsApi.snapshot?.featured);
  return (
    <section className="py-12 lg:py-16">
      <div className="container-page">
        <SectionHeading
          title={home.featured.title}
          subtitle={home.featured.subtitle}
          action={
            <Button to="/projects" variant="secondary" arrow>
              {home.featured.cta}
            </Button>
          }
        />
        {loading && <LoadingState />}
        {error && <ErrorState />}
        {data && (
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {data.map((p) => (
              <ProjectCard key={p.id} project={p} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

function Process() {
  return (
    <section className="bg-brand-50 py-12 lg:py-16">
      <div className="container-page">
        <SectionHeading
          title={home.process.title}
          subtitle={home.process.subtitle}
          action={
            <Button to="/membership" arrow>
              {home.process.cta}
            </Button>
          }
        />
        {/* A real sequence, so numbers are meaningful here */}
        <ol data-reveal className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {membershipSteps.map((step, i) => (
            <li key={step.title} className="relative border-t-2 border-brand-800 pt-5">
              <span className="font-display text-sm font-bold text-brand-600">{i + 1}</span>
              <h3 className="mt-1 text-lg">{step.title}</h3>
              <p className="mt-2 leading-7 text-muted">{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function LatestNews() {
  const { data, loading, error } = useAsync(() => newsApi.latest(3), [], newsApi.snapshot?.list.slice(0, 3));
  return (
    <section className="py-12 lg:py-16">
      <div className="container-page">
        <SectionHeading
          title={home.news.title}
          subtitle={home.news.subtitle}
          action={
            <Button to="/news" variant="secondary" arrow>
              {home.news.cta}
            </Button>
          }
        />
        {loading && <LoadingState />}
        {error && <ErrorState />}
        {data && (
          <ul data-reveal className="mt-8 divide-y divide-mist-200 border-y">
            {data.map((n) => (
              <li key={n.id}>
                <Link
                  className="grid gap-2 py-6 hover:underline sm:grid-cols-[10rem_1fr]"
                  to={'/news/' + n.slug}
                >
                  <time className="text-muted" dateTime={n.date}>
                    {formatDate(n.date)}
                  </time>
                  <h3 className="text-xl">{n.title}</h3>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
