# Housing Cooperative | جمعية الخرسانة للإسكان التعاوني

An Arabic, right-to-left portfolio demo for a Syrian housing cooperative. A prospective member can compare homes, see how an installment plan changes the monthly amount and understand the steps involved in joining.

The association profile, notices, availability, prices in Syrian pounds and project schedules are illustrative. The demo accepts no payments. Both forms run in memory and discard their values on successful validation. Please use fictional details.

[Live demo](https://housing-cooperative.pages.dev/) · [Portfolio case study](https://hamzeh-alzerky.onrender.com/work/housing-cooperative/)

## Explore the site

- Search by project or neighborhood, including Arabic spelling variants and diacritics. Combine region, type and construction status filters.
- Open a project to browse the gallery, unit sizes, sample availability and construction progress.
- Compare down payments and monthly estimates, browse announcements by category and try the membership or contact form.
- Navigate by keyboard using the skip link, disclosure menu, labeled fields and inline validation messages.

[Desktop screenshot at 1440 px](docs/desktop.png) · [Mobile screenshot at 390 px](docs/mobile.png)

<p>
  <img src="docs/desktop.png" width="68%" valign="top" alt="Desktop homepage with introductory text, project cards, membership steps and news">
  <img src="docs/mobile.png" width="22%" valign="top" alt="Mobile homepage with a single column and compact navigation">
</p>

[Desktop interaction recording](docs/desktop-motion.mp4) · [Mobile interaction recording](docs/mobile-motion.mp4)

Both videos are Playwright captures of the production preview in Chromium. The mobile recording uses touch emulation. These files stay outside the published site.

## Run locally

Use Node.js 24.22.3 (pinned in `.node-version`) and npm. The supported lines are Node 22 from 22.12.0 and Node 24. Vite 8 and its React plugin require at least 22.12 on the 22.x line. The accessibility test tooling also requires Node 22.12 or newer.

```sh
npm ci
npm run dev
```

No credentials or configuration files are required. Copy `.env.example` to `.env.local` only for overrides. Restart Vite after changing settings. All `VITE_*` values are public.

| Variable | Purpose |
| --- | --- |
| `VITE_SITE_URL` | Public HTTPS origin without a path. Sets canonical URLs, the static sharing image URL and the sitemap origin. Without it, canonical links use the browser origin and the build omits the sitemap. |
| `VITE_USE_MOCK_API` | Leave enabled for the portfolio. Setting it to `false` with an API base enables the existing read adapters for projects and news. |
| `VITE_API_BASE_URL` | Optional HTTPS API base without credentials, query or fragment. No backend is included. Forms stay local while `siteConfig.isDemo` is true. |

## Architecture

The existing React 18 and TypeScript app uses React Router for lazy page modules. Vite builds static files. Tailwind and `src/index.css` define the palette, type, spacing and focus styles.

- `src/App.tsx` maps routes. The shared layout owns navigation, the demo notice and route focus.
- `src/data` holds the site identity, Arabic copy, project and news records, fees and installment plans. `src/services/api.ts` exposes the asynchronous catalog and form operations.
- `src/hooks` handles request state and form submission. `src/utils` contains Arabic normalization, date and currency formatting, image descriptions and validation. Phone checks use libphonenumber-js with Syria as the default region. These checks cannot confirm ownership or reachability.
- `src/components` provides shared controls, accessible feedback, cards and responsive images. Pages compose these pieces without a separate state store.

### Motion and navigation

`src/motion.css` defines timings, easing and shared interactions. Add `data-reveal` to a section or card for a single entrance when it comes into view. Content starts visible and remains available without an observer. Reduced motion disables transitions and nonessential animation. Hover movement is limited to fine pointers with hover support.

`usePageMotion` manages focus, scroll positions by history entry and viewport observation. The persistent Suspense boundary keeps the current route visible while a lazy page loads. The demo catalog exposes a synchronous snapshot to avoid a loading frame for data already in memory. Remote reads retain their loading and error states.

## Verification

```sh
npm audit
npm audit --omit=dev
npm run typecheck
npm run build
```

Keep mock settings enabled. The tests start and stop their own servers. Leave ports 4180 (development) and 4173 (production preview) free. Build first so the preview checks the current `dist`.

```sh
npx playwright install chromium
npm test
npm run test:preview
```

With system Chromium, set `CHROMIUM_PATH` to its executable path for both test commands instead of downloading a browser. Set `CAPTURE=1` to save full-page screenshots under `test-results/`. Playwright clears that directory on the next run.

The suite covers Arabic search and filters, keyboard navigation, both forms, invalid input, local submission, catalog links, images, error and empty states, the estimator and FAQ. Layout tests visit ten page types at 320, 360, 390, 412, 768, 1024, 1280, 1440 and 1920 CSS pixels. Axe checks the initial pages at 390 and 1440 pixels against applicable WCAG A and AA rules through 2.2. Manual screen-reader and cross-browser checks remain necessary.

Run `npm test -- motion` to exercise live CSS animation events, delayed route imports, history restoration, touch and keyboard navigation, and reduced motion. Close any running Vite development server first.

The production smoke test follows the site's internal links, visits all 19 pages at 390 and 1440 px, refreshes each URL and checks response headers, browser errors, font loading, image decoding and horizontal overflow. With `VITE_SITE_URL` set at build time it also compares the sitemap to the linked routes and checks sharing metadata with JavaScript disabled. The layout shift sums it reports are local observations sensitive to timing and separate from field Core Web Vitals.

## Security boundaries

- The demo uses client-side React Router 7 with static route patterns and JSX text rendering. There is no server rendering or HTML injection step. Catalog slugs are limited to single path segments and catalog images to local raster files in `/images/`.
- Optional API reads omit browser credentials and reject redirects. For a future integration, review the response schema and explicitly add the trusted HTTPS API origin to `connect-src` in both preview and hosting settings. Never put secrets or personal data in build variables.
- The forms use mock responses and have no storage or delivery service. The demo policy blocks native form navigation. Keep the demo flag enabled and use fictional inputs.
- Vite 8 uses Rolldown. The former esbuild postinstall script is no longer in the installed tree. Keep dependency checks enabled and review new lifecycle scripts when changing the lockfile.

## Cloudflare Pages

1. Connect the repository to Pages. Use `main` for production, the repository root as the project directory, `npm run build` as the build command and `dist` as the output directory. Keep automatic dependency installation enabled. The build needs development dependencies.
2. Set `NODE_VERSION=24.22.3` to match `.node-version` and `VITE_SITE_URL=https://housing-cooperative.pages.dev` in the production environment. Use the public origin without a path. Rebuild if the domain changes.
3. Keep `VITE_USE_MOCK_API=true`, leave `VITE_API_BASE_URL` unset and keep `siteConfig.isDemo` enabled. Pages serves static files. Contact and membership submissions stay in the browser and are discarded. There is no delivery service, database or payment processor.
4. Keep Pages' default clean URLs and SPA fallback. No catch-all redirect or top-level `404.html` is needed. With the site URL configured, the build emits an HTML file for each public route. For example, Pages serves `projects/yasmin-gardens.html` at `/projects/yasmin-gardens`. Each file includes its own canonical and Open Graph URL, the shared Arabic preview text and the absolute URL of the 1200 × 630 sharing image. React updates the title, description and image for the current page.
5. After deployment, refresh a project and a news detail URL. Check the response headers on both, then verify `/robots.txt`, `/sitemap.xml` and `/share.jpg` on the public domain.

Vite copies [public/_headers](public/_headers) to `dist/_headers`. Pages applies its `/*` rule to static responses. The policy permits local scripts, styles, images, fonts and connections, blocks framing and native form submissions, disables MIME sniffing and referrer sharing, and denies camera, microphone and location access. Keep it in sync with [security-headers.json](security-headers.json), which Vite preview uses. `npm run test:preview` checks the built rule against that policy. Pages Functions would need to set their own headers.

## Render Static Site

1. Create a Static Site from the branch you intend to publish. Use the repository root. Set `NODE_VERSION=24.22.3` or let Render use the matching `.node-version`.
2. Set the build command to `npm ci && npm run build` and the publish directory to `dist`. Include development dependencies during the build for TypeScript and Vite.
3. Set `VITE_SITE_URL` to the final site origin. Rebuild if the domain changes. Keep the mock defaults.
4. Add a **Rewrite** rule from `/*` to `/index.html` so the router handles direct requests. Keep this catch-all last.
5. Under **Headers**, add each key and value in [security-headers.json](security-headers.json) for `/*`. Vite preview applies these headers locally. Render requires its own settings. Keep HTTPS enabled and check the effective policy after deployment.
6. After deployment, refresh `/projects/yasmin-gardens` and check `/robots.txt`, `/sitemap.xml` and `/share.jpg`.

Page-specific metadata is applied in the browser. Crawlers that skip JavaScript see the shared HTML metadata. The SPA fallback can return HTTP 200 for an unknown path even though the app displays a 404 page with a noindex directive.

## Image and font credits

The eight architectural scenes in `public/images` were generated with OpenAI image generation for this demo. They depict imagined homes. Each has a 400 px and 750 px WebP version. The social image is a crop of the street illustration. No third-party stock photos or Unsplash assets are distributed. Use of generated images is subject to the [OpenAI terms](https://openai.com/policies/terms-of-use/). Replace them with authorized property photography before representing real projects.

IBM Plex Sans Arabic is served locally through Fontsource under the [SIL Open Font License 1.1](public/IBM-Plex-LICENSE.txt). The arch favicon follows the site's existing mark. The screenshots above come from Playwright in Chromium.
