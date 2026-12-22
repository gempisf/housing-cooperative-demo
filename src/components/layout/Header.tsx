import { useEffect, useRef, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { siteConfig } from '@/data/siteConfig';
import { Button } from '@/components/ui/Button';
import { Logo } from './Logo';
import { cn } from '@/utils/cn';

export function Header() {
  const [menu, setMenu] = useState<'open' | 'closing' | 'closed'>('closed');
  const panel = useRef<HTMLElement>(null);
  const open = menu === 'open';
  const close = () => setMenu((state) => (state === 'open' ? 'closing' : state));

  const { pathname } = useLocation();

  useEffect(close, [pathname]);

  // Remove the panel after its exit, immediately if reduced motion is active.
  useEffect(() => {
    if (menu !== 'closing') return;
    let cancelled = false;
    const animations = panel.current?.getAnimations?.() ?? [];
    Promise.allSettled(animations.map((animation) => animation.finished)).then(() => {
      if (!cancelled) setMenu('closed');
    });
    return () => {
      cancelled = true;
    };
  }, [menu]);

  return (
    <header
      className="relative z-40 border-b border-mist-200 bg-white"
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) close();
      }}
      onKeyDown={(e) => {
        if (open && e.key === 'Escape') {
          close();
          e.currentTarget.querySelector<HTMLButtonElement>('[aria-expanded]')?.focus();
        }
      }}
    >
      <div className="container-page flex h-[72px] items-center justify-between gap-6">
        <Logo />

        <nav aria-label={siteConfig.ui.mainNav} className="hidden xl:block">
          <ul className="flex items-center gap-1">
            {siteConfig.nav.map((item) => (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  end={item.path === '/'}
                  className={({ isActive }) =>
                    cn(
                      'nav-link relative block px-3 py-2 text-[15px] font-semibold transition-colors',
                      isActive ? 'text-brand-900' : 'text-muted hover:text-brand-900',
                    )
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Button to={siteConfig.headerCta.to} size="sm" className="hidden sm:inline-flex">
            {siteConfig.headerCta.label}
          </Button>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-brand-900 hover:bg-brand-50 xl:hidden"
            aria-expanded={open}
            aria-controls={open ? 'mobile-menu' : undefined}
            aria-label={open ? siteConfig.ui.closeMenu : siteConfig.ui.openMenu}
            onClick={() => (open ? close() : setMenu('open'))}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {menu !== 'closed' && (
        <nav
          id="mobile-menu"
          ref={panel}
          aria-hidden={!open}
          {...(!open && { inert: '' })}
          onClick={() => close()}
          aria-label={siteConfig.ui.mainNav}

          className="mobile-panel absolute inset-x-0 top-full max-h-[calc(100dvh-7rem)] overflow-y-auto border-y border-mist-200 bg-white xl:hidden"
        >
          <ul className="container-page py-3">
            {siteConfig.nav.map((item) => (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  end={item.path === '/'}
                  className={({ isActive }) =>
                    cn(
                      'flex items-center justify-between border-b border-mist-100 py-4 text-lg font-semibold',
                      isActive ? 'text-brand-800' : 'text-ink',
                    )
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
            <li className="py-4">
              <Button to={siteConfig.headerCta.to} className="w-full">
                {siteConfig.headerCta.label}
              </Button>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
