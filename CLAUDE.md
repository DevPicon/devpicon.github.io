# CLAUDE.md

Guidance for Claude Code (claude.ai/code) when working in this repository.

## Project overview

Personal website of Armando Picón (DevPicon), live at **https://picon.dev**. It presents his work on Android, Kotlin Multiplatform and on-device AI, his talks and publications, and ways to contact him.

It is a Next.js 14 App Router site written in TypeScript, exported as a fully static site (`output: 'export'`) and deployed to GitHub Pages.

## Commands

```bash
npm install            # Install dependencies
npm run dev            # Dev server at http://localhost:3000
npm run build          # Static export to ./out
npm run lint           # ESLint (next lint)
npm test               # Jest + Testing Library
npm run update:content # Refresh src/data/content.json from YouTube, Spotify, Dev.to and Medium
npm run optimize:images
```

## Tech stack

- **Framework**: Next.js 14 (App Router) with static export (`next.config.js`: `output: 'export'`, `trailingSlash: true`, unoptimized images)
- **Language**: TypeScript
- **Styling**: Tailwind CSS plus hand-written component classes in `src/styles/globals.css`
- **i18n**: next-intl with Spanish (default) and English
- **Icons and motion**: Lucide React, Framer Motion
- **Tests**: Jest with jsdom and Testing Library (`jest.config.ts`, mocks for next-intl in `__mocks__/`)
- **Analytics**: Google Analytics 4 with Consent Mode v2 (`GoogleAnalytics.tsx`, `CookieConsent.tsx`)
- **Newsletter**: Mailchimp embedded form on the contact page

## Routes

All pages live under `src/app/[locale]/` and are generated for `es` and `en`.

| Route | What it shows |
| --- | --- |
| `/` (root) | Client redirect to `/es` or `/en` based on the browser language |
| `/[locale]` | Home: hero, about, current focus cards, latest content |
| `/[locale]/publications` and `/publications/[slug]` | Long-form articles written in Markdown |
| `/[locale]/talks` | Talks grouped by month, with slides, videos and session links |
| `/[locale]/contact` | Professional contact, social links and newsletter signup |
| `/[locale]/contributions` | Community timeline. The route exists but is hidden from the navigation |
| `/[locale]/apps` and `/apps/devpicon-content` | Apps and integration notes |
| `/[locale]/privacy` | Site privacy policy, plus per-app policies (`velo`, `markdown-viewer`, `devpicon-content`) |
| `/[locale]/terms/devpicon-content` | Terms for the DevPicon Content integration |

`src/app/sitemap.ts` builds the sitemap. Add new routes there too.

Standalone static pages are served from `public/` as-is:
- `public/android-emulator-hub/` (with `en/` and `pt/` versions)
- `public/charlas/contexto-por-20-lucas/` (interactive talk)

## Navigation

The navbar (`src/components/Navbar.tsx`) has:
- Links: Home, About me (`/#about`), Publications, Talks, Contact
- The "ARMANDO PICÓN" wordmark with a typing tagline cycling "Developer", "Mobile", "Applied AI"
- A Contact call to action, a language switch (ES/EN) and a light/dark theme toggle
- A hamburger menu on mobile

The footer has the wordmark, social icons (GitHub, LinkedIn, Instagram, Twitter/X, YouTube) and a Privacy link.

## Project structure

```
src/
├── app/
│   ├── layout.tsx            # Root layout: Inter font, GA4 scripts
│   ├── page.tsx              # Language redirect
│   ├── sitemap.ts
│   └── [locale]/             # All localized pages (see Routes)
├── components/               # Navbar, Footer, HeroSection, AnimatedText, LatestContentSection,
│                             # ContentCard, ContactHero, ProfessionalContact, SocialLinks,
│                             # NewsletterSection, Timeline, PublicationContent,
│                             # ContentDocumentPage, CookieConsent, GoogleAnalytics
├── content/publications/     # Article bodies: <slug>.es.md and <slug>.en.md
├── data/
│   ├── content.json          # Latest YouTube/podcast/blog items (written by update-content)
│   ├── talks.json            # Talk records with links and provenance
│   ├── talk-resources.json
│   └── timeline.json         # Contributions timeline
├── lib/                      # publications.ts, talks.ts, devpicon-content.ts
├── i18n.ts                   # Locales and next-intl request config
└── styles/globals.css        # Design tokens and component styles
messages/                     # es.json and en.json translations
docs/                         # User stories and the talks editorial record (Spanish)
scripts/                      # update-content.js, optimize-images.js, get-youtube-channel-id.js
```

## Internationalization

- Spanish is the default and primary language; English is complete.
- UI strings live in `messages/es.json` and `messages/en.json`. Keep both files in sync when adding keys.
- Some page-specific copy (apps, privacy policies, talk labels, DevPicon Content documents) is kept in typed objects inside the page or `src/lib/` file instead of the message files.
- Publications have one Markdown file per locale. Talks keep their original title and language.
- There is no middleware: the static export pre-renders both locales and the root page redirects on the client.

## Design system

- Colors are CSS custom properties in `src/styles/globals.css` (`--site-bg`, `--site-ink`, `--site-accent`, ...). Dark is the default; `:root.light` overrides them for the light theme.
- Dark palette: background `#10090b`, ink `#f3eeeb`, accent `#e76655`. Light palette: background `#f2eeeb`, ink `#20191a`, accent `#a6382e`.
- The theme toggle is custom (no next-themes): it switches the `dark`/`light` class on `<html>` and saves the choice in `localStorage` under `theme`.
- Typography: Inter for UI and body text, Georgia for the navbar wordmark.
- The `accent.blue` and `accent.yellow` colors in `tailwind.config.ts` are left over from the first design; prefer the CSS variables.
- Keep hover and focus transitions around 150 to 300 ms, and make layouts work from mobile up.

## Content automation

- `.github/workflows/update-content.yml` runs on manual dispatch only. It runs `scripts/update-content.js`, which writes `src/data/content.json`, and opens a PR with the changes.
- Sources: YouTube Data API v3 (channel `UCX9NJ471o7Wie1DQe94RVIg`), Spotify Web API (show `1iyrRtXu0hrOQJyA7vdGiX`), Dev.to API and Medium RSS.
- Required repository secrets: `YOUTUBE_API_KEY`, `SPOTIFY_CLIENT_ID`, `SPOTIFY_CLIENT_SECRET` (optional `YOUTUBE_CHANNEL_ID`). For local runs copy `.env.local.example` to `.env.local`.
- Talks and publications are edited by hand. `docs/TALKS_EDITORIAL_RECORD.md` explains how talk records and their provenance are kept.

See `API_SETUP.md`, `GITHUB_SECRETS_SETUP.md`, `YOUTUBE_QUICKSTART.md` and `CONTENT_GUIDE.md` for setup details.

## Deployment

- `.github/workflows/deploy.yml` runs on every push to `master`: `npm ci`, `npm run test`, `npm run build`, then uploads `./out` to GitHub Pages. Failing tests block the deploy.
- The custom domain `picon.dev` is set by `public/CNAME`.
- Work on feature branches and merge to `master` through pull requests.

## Analytics and privacy

- GA4 measurement ID `G-WRZ0G12DGD`, loaded directly with gtag.js (no `@next/third-parties`).
- Consent Mode v2 defaults every consent type to `denied`. `CookieConsent` updates consent when the visitor accepts or rejects and stores the choice in `localStorage`.
- The newsletter signup is tracked as the `newsletter_signup` event.

## Accessibility

- Give every interactive element an accessible name (`aria-label` where there is no visible text).
- Give images descriptive `alt` text, translated through the message files.
- Keep keyboard navigation and visible focus states working.

## Assets

- Images in `public/` are WebP where possible (for example `armando-kotlinconf.webp`, the hero portrait, and `images/publications/`). `scripts/optimize-images.js` converts images with Sharp; see `IMAGE_OPTIMIZATION.md`.
- Publication covers need both the WebP cover and a JPG social image.
