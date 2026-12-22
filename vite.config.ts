import { fileURLToPath } from 'node:url';
import headers from './security-headers.json' with { type: 'json' };
import { defineConfig, loadEnv, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { projects } from './src/data/projects.ts';
import { news } from './src/data/news.ts';

function discovery(url?: string): Plugin {
  const origin = url ? new URL(url).origin : '';
  const paths = [
    '/',
    '/about',
    '/membership',
    '/payments',
    '/contact',
    '/projects',
    '/news',
    ...projects.map((p) => '/projects/' + p.slug),
    ...news.map((n) => '/news/' + n.slug),
  ];
  return {
    name: 'site-discovery',
    apply: 'build',
    generateBundle: {
      order: 'post',
      handler(_, bundle) {
        this.emitFile({
          type: 'asset',
          fileName: 'robots.txt',
          source: 'User-agent: *\nAllow: /\n' + (origin ? 'Sitemap: ' + origin + '/sitemap.xml\n' : ''),
        });
        if (!origin) return;

        // Pages serves /about.html at /about. Reuse Vite's finished shell so crawlers
        // see the requested URL even before React loads, without duplicating assets.
        const index = bundle['index.html'];
        if (index?.type !== 'asset') throw new Error('Missing HTML entry');
        const template = index.source.toString();
        for (const path of paths) {
          if (!/^\/[a-z0-9-]*(?:\/[a-z0-9-]+)?$/.test(path)) throw new Error('Invalid public path: ' + path);
          const source = template.replace('</head>', `  <link rel="canonical" href="${origin}${path}" />
    <meta property="og:url" content="${origin}${path}" />
    <meta property="og:image" content="${origin}/share.jpg" />
  </head>`);
          if (path === '/') index.source = source;
          else this.emitFile({ type: 'asset', fileName: path.slice(1) + '.html', source });
        }
        this.emitFile({
          type: 'asset',
          fileName: 'sitemap.xml',
          source:
            '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
            paths.map((path) => '<url><loc>' + origin + path + '</loc></url>').join('\n') +
            '</urlset>',
        });
      },
    },
  };
}
// These settings are public. Reject credentials and non-HTTPS endpoints before bundling.
function checkPublicUrl(key: string, value?: string) {
  if (!value) return;
  const url = URL.parse(value);
  if (
    !url ||
    url.protocol !== 'https:' ||
    url.username ||
    url.password ||
    url.search ||
    url.hash ||
    (key === 'VITE_SITE_URL' && url.pathname !== '/')
  ) {
    throw new Error(
      `${key} must be a public HTTPS URL without credentials, query or fragment. Use an origin for VITE_SITE_URL.`,
    );
  }
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.');
  checkPublicUrl('VITE_SITE_URL', env.VITE_SITE_URL);
  checkPublicUrl('VITE_API_BASE_URL', env.VITE_API_BASE_URL);
  return {
    plugins: [react(), discovery(env.VITE_SITE_URL)],
    resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
    preview: { headers },
    build: { target: 'es2020' },
  };
});
