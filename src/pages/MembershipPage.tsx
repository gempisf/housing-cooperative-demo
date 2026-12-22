import { Info } from 'lucide-react';
import { siteConfig } from '@/data/siteConfig';
import { membershipBenefits, membershipRequirements, membershipSteps } from '@/data/membership';
import { Seo } from '@/components/ui/Seo';
import { PageHero } from '@/components/ui/PageHero';
import { Icon } from '@/components/ui/Icon';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { MembershipForm } from '@/components/forms/MembershipForm';

const copy = siteConfig.pages.membership;

export default function MembershipPage() {
  return (
    <>
      <Seo title={copy.seo.title} description={copy.seo.description} />
      <PageHero title={copy.hero.title} subtitle={copy.hero.subtitle} crumbs={[{ label: copy.hero.title }]} />

      {/* Requirements */}
      <section className="py-12 lg:py-16">
        <div className="container-page">
          <SectionHeading title={copy.requirements.title} subtitle={copy.requirements.subtitle} />
          <ul data-reveal className="mt-10 grid gap-x-12 gap-y-8 md:grid-cols-2">
            {membershipRequirements.map((r) => (
              <li key={r.title} className="flex gap-4 border-t border-mist-200 pt-6">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-800">
                  <Icon name={r.icon} className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-lg">{r.title}</h3>
                  <p className="mt-1 leading-7 text-muted">{r.description}</p>
                </div>
              </li>
            ))}
          </ul>
          {siteConfig.isDemo && (
            <p className="mt-8 flex items-start gap-2 rounded-lg bg-brand-50 p-4 text-sm leading-7 text-brand-900">
              <Info className="mt-1 h-4 w-4 shrink-0" aria-hidden="true" />
              {siteConfig.demoNotice}
            </p>
          )}
        </div>
      </section>

      {/* Steps */}
      <section className="bg-mist-50 py-12 lg:py-16">
        <div className="container-page">
          <SectionHeading title={copy.steps.title} subtitle={copy.steps.subtitle} />
          <ol data-reveal className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {membershipSteps.map((s, i) => (
              <li key={s.title} className="border-t-2 border-brand-800 pt-5">
                <span className="font-display text-sm font-bold text-brand-600">{i + 1}</span>
                <h3 className="mt-1 text-lg">{s.title}</h3>
                <p className="mt-2 leading-7 text-muted">{s.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Form + benefits */}
      <section className="py-16 lg:py-24">
        <div className="container-page grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <h2 className="text-2xl">{copy.benefits.title}</h2>
            <ul data-reveal className="mt-6 space-y-5">
              {membershipBenefits.map((b) => (
                <li key={b.title} className="flex gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-900 text-white">
                    <Icon name={b.icon} className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="text-base">{b.title}</h3>
                    <p className="text-muted">{b.description}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div id="apply" className="rounded-xl border border-mist-200 p-6 sm:p-8">
            <h2 className="text-2xl">{copy.form.title}</h2>
            <p className="mb-6 mt-2 text-muted">{copy.form.subtitle}</p>
            <MembershipForm />
          </div>
        </div>
      </section>
    </>
  );
}
