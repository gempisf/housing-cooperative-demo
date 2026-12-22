import { siteConfig } from '@/data/siteConfig';
import { Seo } from '@/components/ui/Seo';
import { Button } from '@/components/ui/Button';

const copy = siteConfig.pages.notFound;

export default function NotFoundPage() {
  return (
    <section className="container-page py-24 text-center">
      <Seo title={copy.title} description={copy.text} noIndex />
      <div
        aria-hidden="true"
        className="arch mx-auto mb-8 flex h-32 w-24 items-end justify-center border-2 border-b-0 border-brand-300 pb-3 font-display text-3xl font-extrabold text-brand-700"
      >
        404
      </div>
      <h1 className="text-3xl">{copy.title}</h1>
      <p className="mt-3 text-muted">{copy.text}</p>
      <Button to="/" className="mt-8" arrow>
        {copy.cta}
      </Button>
    </section>
  );
}
