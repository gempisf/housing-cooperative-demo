import { siteConfig } from '@/data/siteConfig';
import { Seo } from '@/components/ui/Seo';
import { PageHero } from '@/components/ui/PageHero';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { SmartImage } from '@/components/ui/SmartImage';
import { SectionHeading } from '@/components/ui/SectionHeading';

const about = siteConfig.pages.about;

export default function AboutPage() {
  return (
    <>
      <Seo title={about.seo.title} description={about.seo.description} />
      <PageHero
        title={about.hero.title}
        subtitle={about.hero.subtitle}
        crumbs={[{ label: about.hero.title }]}
      />

      {/* Story */}
      <section className="py-12 lg:py-16">
        <div className="container-page grid items-center gap-12 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl">{about.story.title}</h2>
            <div className="mt-5 space-y-4 text-[17px] leading-9 text-muted">
              {about.story.text.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
          <div data-reveal className="aspect-[4/3] overflow-hidden rounded-xl bg-mist-100">
            <SmartImage
              src={about.story.image}
              alt={about.story.imageAlt}
              sizes="(min-width:1024px) 560px, 100vw"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Vision & mission */}
      <section data-reveal className="container-page grid gap-4 md:grid-cols-2">
        <div className="rounded-xl bg-brand-900 p-8 text-white sm:p-10">
          <Icon name="eye" className="h-7 w-7 text-brand-300" />
          <h2 className="mt-4 text-2xl text-white">{about.vision.title}</h2>
          <p className="mt-3 text-lg leading-9 text-brand-100/85">{about.vision.text}</p>
        </div>
        <div className="rounded-xl bg-mist-100 p-8 sm:p-10">
          <Icon name="target" className="h-7 w-7 text-brand-700" />
          <h2 className="mt-4 text-2xl">{about.mission.title}</h2>
          <p className="mt-3 text-lg leading-9 text-muted">{about.mission.text}</p>
        </div>
      </section>

      {/* Goals */}
      <section className="py-12 lg:py-16">
        <div className="container-page">
          <SectionHeading title={about.goals.title} />
          <ul data-reveal className="mt-10 grid gap-x-12 gap-y-8 md:grid-cols-2">
            {about.goals.items.map((g) => (
              <li key={g.title} className="flex gap-4 border-t border-mist-200 pt-6">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-800">
                  <Icon name={g.icon} className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-lg">{g.title}</h3>
                  <p className="mt-1 leading-7 text-muted">{g.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Values */}
      <section data-reveal className="py-16">
        <div className="container-page">
          <h2 className="text-2xl">{about.values.title}</h2>
          <ul className="mt-6 flex flex-wrap gap-3">
            {about.values.items.map((v) => (
              <li
                key={v}
                className="border-s-2 border-brand-200 ps-4 py-2 font-display font-bold text-brand-900"
              >
                {v}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="pb-20">
        <div className="container-page">
          <div className="flex flex-col items-start justify-between gap-6 rounded-xl bg-brand-900 p-8 sm:p-10 md:flex-row md:items-center">
            <div>
              <h2 className="text-2xl text-white">{about.cta.title}</h2>
              <p className="mt-2 text-brand-100/80">{about.cta.text}</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button to={about.cta.primary.to} variant="light" arrow>
                {about.cta.primary.label}
              </Button>
              <Button to={about.cta.secondary.to} variant="outlineLight">
                {about.cta.secondary.label}
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
