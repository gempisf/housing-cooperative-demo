import { Link } from 'react-router-dom';
import { Logo } from './Logo';
import { siteConfig } from '@/data/siteConfig';

export function Footer() {
  return (
    <footer className="bg-brand-950 text-white">
      <div className="container-page grid gap-10 py-12 md:grid-cols-2">
        <div>
          <Logo light />
          <p className="mt-5 max-w-md leading-8 text-brand-100">{siteConfig.demoNotice}</p>
        </div>
        <nav aria-label="روابط التذييل" className="grid grid-cols-2 gap-x-4">
          {siteConfig.nav.slice(1).map((item) => (
            <Link key={item.path} className="flex min-h-11 items-center hover:underline" to={item.path}>
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
