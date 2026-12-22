/**
 * ============================================================
 *  API service layer (Backend-ready)
 * ============================================================
 * Every page talks to data ONLY through this file.
 *
 *  - Demo mode (default): returns the files in src/data. Nothing is sent or stored.
 *  - Real backend: set VITE_USE_MOCK_API=false and VITE_API_BASE_URL in .env,
 *    then adjust the endpoint paths and response shapes below.
 */
import { siteConfig } from '@/data/siteConfig';
import { projects } from '@/data/projects';
import { news } from '@/data/news';

import type { ContactFormValues, MembershipFormValues, NewsItem, Project, SubmitResult } from '@/types';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL?.replace(/\/$/, '');
const USE_MOCK = !API_BASE_URL || import.meta.env.VITE_USE_MOCK_API !== 'false';

const sleep = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE_URL}${path}`, {
    redirect: 'error',
    credentials: 'omit',
    referrerPolicy: 'no-referrer',
    headers: { Accept: 'application/json' },
    ...init,
  });
  if (!res.ok) throw new Error(`Request failed with status ${res.status}`);
  return (await res.json()) as T;
}

const post = <T>(path: string, body: unknown) =>
  request<T>(path, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });

// Router parameters are decoded. Never pass separators, dot segments or query text to the API.
function validSlug(slug: string) {
  return typeof slug === 'string' && /^[\p{L}\p{M}\p{N}_-]{1,128}$/u.test(slug);
}

function localRecord<T extends { slug: string }>(records: T[], slug: string) {
  return validSlug(slug) ? (records.find((item) => item.slug === slug) ?? null) : null;
}

async function bySlug<T extends { slug: string }>(
  path: '/projects' | '/news',
  records: T[],
  slug: string,
): Promise<T | null> {
  if (USE_MOCK) return localRecord(records, slug);
  if (!validSlug(slug)) return null;
  return request(`${path}/${encodeURIComponent(slug)}`);
}

async function catalog<T extends { slug: string }>(path: string): Promise<T[]> {
  const items = await request<T[]>(path);
  if (!Array.isArray(items) || !items.every((item) => validSlug(item?.slug))) {
    throw new Error('Invalid catalog response');
  }
  return items;
}

// Bundled records are already available on the first render. Remote reads have no snapshot.
const featured = projects.filter((project) => project.featured);
const latest = [...news].sort((a, b) => b.date.localeCompare(a.date));

export const projectsApi = {
  snapshot: USE_MOCK
    ? { list: projects, featured, bySlug: (slug: string) => localRecord(projects, slug) }
    : undefined,
  list: (): Promise<Project[]> => (USE_MOCK ? Promise.resolve(projects) : catalog<Project>('/projects')),
  featured: async (): Promise<Project[]> =>
    USE_MOCK ? featured : catalog<Project>('/projects?featured=true'),
  bySlug: (slug: string) => bySlug('/projects', projects, slug),
};

export const newsApi = {
  snapshot: USE_MOCK ? { list: latest, bySlug: (slug: string) => localRecord(news, slug) } : undefined,
  list: (): Promise<NewsItem[]> => (USE_MOCK ? Promise.resolve(latest) : catalog<NewsItem>('/news')),
  latest: async (count: number): Promise<NewsItem[]> =>
    USE_MOCK ? latest.slice(0, count) : catalog<NewsItem>(`/news?limit=${count}`),
  bySlug: (slug: string) => bySlug('/news', news, slug),
};

export const membershipApi = {
  /** Demo mode: simulates a short delay and stores NOTHING. */
  submit: async (values: MembershipFormValues): Promise<SubmitResult> => {
    if (siteConfig.isDemo || USE_MOCK) {
      await sleep(900);
      return { ok: true, persisted: false };
    }
    await post('/membership-applications', values);
    return { ok: true, persisted: true };
  },
};

export const contactApi = {
  /** Demo mode: simulates a short delay and sends NOTHING. */
  send: async (values: ContactFormValues): Promise<SubmitResult> => {
    if (siteConfig.isDemo || USE_MOCK) {
      await sleep(700);
      return { ok: true, persisted: false };
    }
    await post('/contact-messages', values);
    return { ok: true, persisted: true };
  },
};
