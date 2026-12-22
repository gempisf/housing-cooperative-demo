import { useLayoutEffect, useRef } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';

// A single observer per route, including content arriving after the initial render.
// Everything starts visible. Only elements that enter from below get an entrance.
function observeReveals(root: HTMLElement) {
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      observer.unobserve(entry.target);
      entry.target.classList.add('revealed');
    }
  });

  function visit(node: Element, added: boolean) {
    const track = (el: Element) => {
      if (!added) observer.unobserve(el);
      else if (el.getBoundingClientRect().top >= innerHeight || el.matches('[role=progressbar]')) {
        observer.observe(el);
      }
    };
    if (node.matches('[data-reveal]')) track(node);
    node.querySelectorAll('[data-reveal]').forEach(track);
  }
  visit(root, true);
  const changes = new MutationObserver((records) => {
    for (const record of records) {
      record.removedNodes.forEach((node) => node instanceof Element && visit(node, false));
      record.addedNodes.forEach((node) => node instanceof Element && visit(node, true));
    }
  });
  changes.observe(root, { childList: true, subtree: true });
  return () => {
    changes.disconnect();
    observer.disconnect();
  };
}

export function usePageMotion() {
  const main = useRef<HTMLElement>(null);
  const positions = useRef(new Map<string, number>());
  const { key } = useLocation();
  const action = useNavigationType();

  useLayoutEffect(() => {
    const previous = history.scrollRestoration;
    history.scrollRestoration = 'manual';
    return () => {
      history.scrollRestoration = previous;
    };
  }, []);

  useLayoutEffect(() => {
    const root = main.current!;
    const saved = positions.current;
    const y = action === 'POP' ? (saved.get(key) ?? 0) : 0;
    // The header is usable before the first lazy page resolves. Respect focus already placed there.
    const initialLoad = action === 'POP' && saved.size === 0;
    if (!initialLoad || document.activeElement === document.body) root.focus({ preventScroll: true });
    window.scrollTo(0, y);

    // Restoring a deep position can require the catalog to finish rendering first.
    const pending = new MutationObserver(() => {
      if (!root.querySelector('[data-loading]')) {
        window.scrollTo(0, y);
        pending.disconnect();
      }
    });
    if (y && root.querySelector('[data-loading]')) pending.observe(root, { childList: true, subtree: true });
    const cancel = () => pending.disconnect();
    const remember = () => {
      saved.set(key, window.scrollY);
      if (saved.size > 100) saved.delete(saved.keys().next().value!);
    };
    // Only fade the outgoing page while a lazy import is actually pending.
    const leave = () => {
      remember();
      root.classList.toggle('leaving', (history.state?.key ?? 'default') !== key);
    };
    window.addEventListener('popstate', leave);
    window.addEventListener('click', leave);
    window.addEventListener('scroll', remember, { passive: true });
    window.addEventListener('wheel', cancel, { passive: true });
    window.addEventListener('touchstart', cancel, { passive: true });
    window.addEventListener('keydown', cancel);
    const stop = observeReveals(root);
    return () => {
      stop?.();
      cancel();
      window.removeEventListener('popstate', leave);
      window.removeEventListener('click', leave);
      window.removeEventListener('scroll', remember);
      window.removeEventListener('wheel', cancel);
      window.removeEventListener('touchstart', cancel);
      window.removeEventListener('keydown', cancel);
    };
  }, [key, action]);
  return { main, key };
}
