import { useMemo, useState } from 'react';
import { newsCategoryLabels } from '@/data/news';
import { siteConfig } from '@/data/siteConfig';
import { newsApi } from '@/services/api';
import { useAsync } from '@/hooks/useAsync';
import { cn } from '@/utils/cn';
import type { NewsCategory } from '@/types';
import { Seo } from '@/components/ui/Seo';
import { PageHero } from '@/components/ui/PageHero';
import { EmptyState, ErrorState, LoadingState } from '@/components/ui/StateBlocks';
import { NewsCard } from '@/components/cards/NewsCard';

const copy = siteConfig.pages.news;

export default function NewsPage() {
  const { data, loading, error } = useAsync(newsApi.list, [], newsApi.snapshot?.list);
  const [category, setCategory] = useState<NewsCategory | 'all'>('all');

  const items = useMemo(
    () => (data ?? []).filter((n) => category === 'all' || n.category === category),
    [data, category],
  );
  const showFeatured = category === 'all' && items.length > 0;
  const [first, ...rest] = items;
  const gridItems = showFeatured ? rest : items;

  const options: { value: NewsCategory | 'all'; label: string }[] = [
    { value: 'all', label: copy.filterAll },
    ...(Object.keys(newsCategoryLabels) as NewsCategory[]).map((c) => ({
      value: c,
      label: newsCategoryLabels[c],
    })),
  ];

  return (
    <>
      <Seo title={copy.seo.title} description={copy.seo.description} />
      <PageHero title={copy.hero.title} subtitle={copy.hero.subtitle} crumbs={[{ label: copy.hero.title }]} />

      <section className="py-12 lg:py-16">
        <div className="container-page">
          <h2 className="mb-4 text-xl">الأخبار حسب التصنيف</h2>
          <div className="flex flex-wrap gap-2" role="group" aria-label={copy.hero.title}>
            {options.map((o) => (
              <button
                key={o.value}
                type="button"
                aria-pressed={category === o.value}
                onClick={() => setCategory(o.value)}
                className={cn(
                  'rounded-full px-5 py-2 text-sm font-semibold transition-colors',
                  category === o.value
                    ? 'bg-brand-800 text-white'
                    : 'bg-white text-brand-900 ring-1 ring-inset ring-mist-300 hover:ring-brand-400',
                )}
              >
                {o.label}
              </button>
            ))}
          </div>

          {loading && <LoadingState />}
          {error && <ErrorState />}
          <div className="results" key={items.map((item) => item.id).join(',')}>
            {data && items.length === 0 && <EmptyState title={copy.empty} text="" />}

            {showFeatured && first && (
              <div className="mt-8">
                <NewsCard item={first} featured />
              </div>
            )}
            {gridItems.length > 0 && (
              <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {gridItems.map((n) => (
                  <NewsCard key={n.id} item={n} />
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
