import { useState } from 'react';
import { Info } from 'lucide-react';
import { siteConfig } from '@/data/siteConfig';
import {
  estimatorConfig,
  installmentPlans,
  paymentFaqs,
  paymentProcedures,
  subscriptionFees,
} from '@/data/membership';
import { formatCurrency, formatNumber } from '@/utils/format';
import { Seo } from '@/components/ui/Seo';
import { PageHero } from '@/components/ui/PageHero';
import { Button } from '@/components/ui/Button';
import { Accordion } from '@/components/ui/Accordion';
import { SectionHeading } from '@/components/ui/SectionHeading';

const copy = siteConfig.pages.payments;

function Estimator() {
  const e = copy.estimator;
  const [price, setPrice] = useState(estimatorConfig.defaultPrice);
  const [planId, setPlanId] = useState(estimatorConfig.defaultPlanId);
  const plan = installmentPlans.find((p) => p.id === planId) ?? installmentPlans[0];

  const down = (price * plan.downPaymentPercent) / 100;
  const financed = price - down;
  const monthly = financed / plan.durationMonths;

  return (
    <div className="grid overflow-hidden rounded-xl border border-mist-200 lg:grid-cols-2">
      <div className="space-y-6 p-6 sm:p-8">
        <div>
          <div className="flex items-baseline justify-between">
            <label htmlFor="est-price" className="font-semibold text-brand-950">
              {e.price}
            </label>
            <output htmlFor="est-price" className="font-display text-lg font-bold text-brand-800">
              {formatCurrency(price)}
            </output>
          </div>
          <input
            id="est-price"
            type="range"
            min={estimatorConfig.minPrice}
            max={estimatorConfig.maxPrice}
            step={estimatorConfig.step}
            value={price}
            onChange={(ev) => setPrice(Number(ev.target.value))}
            className="mt-3 w-full accent-brand-800"
          />
          <div className="mt-1 flex justify-between text-xs text-muted">
            <span>{formatCurrency(estimatorConfig.minPrice)}</span>
            <span>{formatCurrency(estimatorConfig.maxPrice)}</span>
          </div>
        </div>

        <fieldset>
          <legend className="mb-2 font-semibold text-brand-950">{e.plan}</legend>
          <div className="grid gap-2">
            {installmentPlans.map((p) => (
              <label
                key={p.id}
                className="flex cursor-pointer items-center gap-3 rounded-lg border border-mist-300 px-4 py-3 transition-colors hover:border-brand-400 has-[:checked]:border-brand-700 has-[:checked]:bg-brand-50"
              >
                <input
                  type="radio"
                  name="plan"
                  value={p.id}
                  checked={planId === p.id}
                  onChange={() => setPlanId(p.id)}
                  className="h-4 w-4 accent-brand-800"
                />
                <span className="font-semibold">{p.name}</span>
                <span className="ms-auto text-sm text-muted">
                  {formatNumber(p.durationMonths)} {copy.plans.months}
                </span>
              </label>
            ))}
          </div>
        </fieldset>
      </div>

      <div className="flex flex-col justify-center bg-brand-900 p-6 text-white sm:p-8" aria-live="polite">
        <p className="text-brand-100/80">{e.monthly}</p>
        <p className="mt-1 font-display text-4xl font-extrabold tabular-nums">{formatCurrency(monthly)}</p>
        <dl className="mt-6 space-y-3 border-t border-white/15 pt-5">
          <div className="flex justify-between gap-4">
            <dt className="text-brand-100/80">
              {e.downPayment} ({formatNumber(plan.downPaymentPercent)}%)
            </dt>
            <dd className="font-semibold tabular-nums">{formatCurrency(down)}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-brand-100/80">{e.financed}</dt>
            <dd className="font-semibold tabular-nums">{formatCurrency(financed)}</dd>
          </div>
        </dl>
        <p className="mt-6 text-sm leading-7 text-brand-100/70">{e.disclaimer}</p>
      </div>
    </div>
  );
}

export default function PaymentsPage() {
  return (
    <>
      <Seo title={copy.seo.title} description={copy.seo.description} />
      <PageHero title={copy.hero.title} subtitle={copy.hero.subtitle} crumbs={[{ label: copy.hero.title }]} />

      <div className="container-page pt-10">
        <p className="flex items-start gap-2 rounded-lg bg-brand-50 p-4 leading-7 text-brand-900">
          <Info className="mt-1.5 h-4 w-4 shrink-0" aria-hidden="true" />
          {copy.notice}
        </p>
      </div>

      {/* Fees */}
      <section className="py-12 lg:py-16">
        <div className="container-page">
          <SectionHeading title={copy.fees.title} />
          <ul className="mt-10 grid gap-6 md:grid-cols-3">
            {subscriptionFees.map((f) => (
              <li key={f.id} className="rounded-xl border border-mist-200 p-6">
                <h3 className="text-lg">{f.title}</h3>
                <p className="mt-3 font-display text-3xl font-extrabold text-brand-800">
                  {f.amount !== undefined ? formatCurrency(f.amount) : f.valueText}
                </p>
                {f.period && <p className="text-sm font-semibold text-muted">{f.period}</p>}
                <p className="mt-3 leading-7 text-muted">{f.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Plans + estimator */}
      <section className="bg-mist-50 py-12 lg:py-16">
        <div className="container-page">
          <SectionHeading title={copy.plans.title} subtitle={copy.plans.subtitle} />
          <ul className="mt-10 grid gap-6 md:grid-cols-3">
            {installmentPlans.map((p) => (
              <li key={p.id} className="rounded-xl border border-mist-200 bg-white p-6">
                <h3 className="text-lg">{p.name}</h3>
                <dl className="mt-4 grid grid-cols-2 gap-3">
                  <div>
                    <dt className="text-sm text-muted">{copy.plans.down}</dt>
                    <dd className="font-display text-2xl font-extrabold text-brand-800">
                      {formatNumber(p.downPaymentPercent)}%
                    </dd>
                  </div>
                  <div>
                    <dt className="text-sm text-muted">{copy.plans.months}</dt>
                    <dd className="font-display text-2xl font-extrabold text-brand-800">
                      {formatNumber(p.durationMonths)}
                    </dd>
                  </div>
                </dl>
                <p className="mt-4 leading-7 text-muted">{p.description}</p>
              </li>
            ))}
          </ul>

          <div className="mt-14">
            <h2 className="text-2xl">{copy.estimator.title}</h2>
            <p className="mb-6 mt-2 text-muted">{copy.estimator.subtitle}</p>
            <div className="bg-white">
              <Estimator />
            </div>
          </div>
        </div>
      </section>

      {/* Procedures */}
      <section className="py-12 lg:py-16">
        <div className="container-page">
          <SectionHeading title={copy.procedures.title} subtitle={copy.procedures.subtitle} />
          <ol className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {paymentProcedures.map((s, i) => (
              <li key={s.title} className="border-t-2 border-brand-800 pt-5">
                <span className="font-display text-sm font-bold text-brand-600">{i + 1}</span>
                <h3 className="mt-1 text-lg">{s.title}</h3>
                <p className="mt-2 leading-7 text-muted">{s.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-mist-50 py-12 lg:py-16">
        <div className="container-page grid gap-10 lg:grid-cols-[0.7fr_1.3fr]">
          <div>
            <h2 className="text-3xl">{copy.faq.title}</h2>
            <div className="mt-8 rounded-xl bg-brand-900 p-6 text-white">
              <h3 className="text-lg text-white">{copy.cta.title}</h3>
              <p className="mt-2 leading-7 text-brand-100/80">{copy.cta.text}</p>
              <Button to={copy.cta.primary.to} variant="light" className="mt-5" arrow>
                {copy.cta.primary.label}
              </Button>
            </div>
          </div>
          <Accordion items={paymentFaqs} />
        </div>
      </section>
    </>
  );
}
