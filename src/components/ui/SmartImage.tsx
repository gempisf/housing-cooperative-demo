import { useEffect, useState } from 'react';
import { ImageOff } from 'lucide-react';
import { illustration, isLocalImage } from '@/utils/images';

interface SmartImageProps {
  src: string;
  alt: string;
  className?: string;
  /** Responsive sizes hint, e.g. "(min-width:1024px) 33vw, 100vw" */
  sizes?: string;
  /** Use for above-the-fold images (disables lazy loading) */
  priority?: boolean;
}

/**
 * Responsive, lazy image with a graceful fallback if the source fails to load.
 */
export function SmartImage({ src, alt, className = '', sizes = '100vw', priority = false }: SmartImageProps) {
  const [failed, setFailed] = useState(false);
  useEffect(() => setFailed(false), [src]);

  if (failed || !isLocalImage(src)) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`${className} flex items-center justify-center bg-brand-100 text-brand-700`}
      >
        <ImageOff className="h-8 w-8 opacity-60" aria-hidden="true" />
      </div>
    );
  }

  const local = illustration(src);
  return (
    <img
      key={src}
      onLoad={(event) => event.currentTarget.classList.add('image-ready')}
      src={src}
      srcSet={local?.srcSet}
      sizes={sizes}
      alt={alt ? (local?.alt ?? alt) : ''}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
