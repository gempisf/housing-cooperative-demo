import { Link, useParams } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { newsCategoryLabels } from '@/data/news';
import { siteConfig } from '@/data/siteConfig';
import { newsApi } from '@/services/api';
import { useAsync } from '@/hooks/useAsync';
import { formatDate } from '@/utils/format';
import { Seo } from '@/components/ui/Seo';
import { Button } from '@/components/ui/Button';
import { SmartImage } from '@/components/ui/SmartImage';
import { ErrorState, LoadingState } from '@/components/ui/StateBlocks';

const copy = siteConfig.pages.news;

export default function NewsDetailsPage() {
  const { slug = '' } = useParams<{ slug: string }>();
  const {
    data: item,
    loading,
    error,
  } = useAsync(() => newsApi.bySlug(slug), [slug], newsApi.snapshot?.bySlug(slug));

  if (loading) return <LoadingState />;
  if (error) return <ErrorState />;

  if (!item) {
    return (
      <div className="container-page py-24 text-center">
        <Seo title={copy.notFound.title} description={copy.notFound.text} noIndex />
        <h1 className="text-3xl">{copy.notFound.title}</h1>
        <p className="mt-3 text-muted">{copy.notFound.text}</p>
        <Button to="/news" className="mt-6">
          {copy.notFound.cta}
        </Button>
      </div>
    );
  }

  return (
    <article className="container-page max-w-3xl py-12 lg:py-16">
      <Seo title={item.title} description={item.excerpt} image={item.image} />
      <Link
        to="/news"
        className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-brand-700 hover:text-brand-900"
      >
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
        {copy.back}
      </Link>
      <div className="flex items-center gap-3 text-sm text-muted">
        <span className="rounded bg-brand-50 px-3 py-0.5 font-semibold text-brand-800">
          {newsCategoryLabels[item.category]}
        </span>
        <time dateTime={item.date}>{formatDate(item.date)}</time>
      </div>
      <h1 className="mt-4 text-3xl leading-[1.4] sm:text-4xl">{item.title}</h1>
      <div data-reveal className="mt-8 aspect-[16/9] overflow-hidden rounded-xl bg-mist-100">
        <SmartImage
          src={item.image}
          alt={item.title}
          priority
          sizes="(min-width:768px) 768px, 100vw"
          className="h-full w-full object-cover"
        />
      </div>
      <div className="mt-8 space-y-5 text-lg leading-10 text-ink/90">
        {item.content.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>
    </article>
  );
}
