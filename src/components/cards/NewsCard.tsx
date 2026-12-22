import { Link } from 'react-router-dom';
import type { NewsItem } from '@/types';
import { newsCategoryLabels } from '@/data/news';
import { siteConfig } from '@/data/siteConfig';
import { SmartImage } from '@/components/ui/SmartImage';
import { formatDate } from '@/utils/format';
import { cn } from '@/utils/cn';

interface NewsCardProps {
  item: NewsItem;
  /** Large horizontal layout used for the newest article on the News page */
  featured?: boolean;
}

export function NewsCard({ item, featured }: NewsCardProps) {
  return (
    <article
      data-reveal
      className={cn(
        'listing group relative overflow-hidden rounded-xl border border-mist-200 bg-white hover:border-brand-400',
        featured ? 'grid md:grid-cols-2' : 'flex h-full flex-col',
      )}
    >
      <div
        className={cn(
          'overflow-hidden bg-mist-100',
          featured ? 'aspect-[16/10] md:aspect-auto md:min-h-[320px]' : 'aspect-[16/10]',
        )}
      >
        <SmartImage
          src={item.image}
          alt={item.title}
          sizes={
            featured
              ? '(min-width:768px) 50vw, 100vw'
              : '(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw'
          }
          className="h-full w-full object-cover listing-image"
        />
      </div>
      <div className={cn('flex flex-col p-5', featured && 'justify-center md:p-10')}>
        <div className="flex items-center gap-3 text-sm text-muted">
          <span className="rounded bg-brand-50 px-3 py-0.5 font-semibold text-brand-800">
            {newsCategoryLabels[item.category]}
          </span>
          <time dateTime={item.date}>{formatDate(item.date)}</time>
        </div>
        <h3 className={cn('mt-3', featured ? 'text-2xl lg:text-3xl' : 'text-lg')}>
          <Link
            to={`/news/${item.slug}`}
            className="transition-colors after:absolute after:inset-0 hover:text-brand-700"
          >
            {item.title}
          </Link>
        </h3>
        <p className="mt-3 leading-7 text-muted">{item.excerpt}</p>
        <span className="mt-4 text-sm font-semibold text-brand-700">{siteConfig.ui.readMore}</span>
      </div>
    </article>
  );
}
