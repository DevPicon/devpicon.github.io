# Armando Picón - Personal Website

Source of [picon.dev](https://picon.dev), the personal website of Armando Picón: Android, Kotlin Multiplatform and on-device AI, plus talks, publications and the Codalot podcast.

Built with Next.js 14, TypeScript and Tailwind CSS, exported as a static site and hosted on GitHub Pages.

## 🚀 Tech Stack

- **Framework**: Next.js 14 (App Router, static export)
- **Language**: TypeScript
- **Styling**: Tailwind CSS and CSS custom properties
- **i18n**: next-intl, Spanish and English. The root URL selects Spanish when the browser language starts with `es` and English otherwise.
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Tests**: Jest and Testing Library
- **Analytics**: Google Analytics 4 with Consent Mode v2
- **Deployment**: GitHub Pages via GitHub Actions

## 🎨 Features

- 🌍 Bilingual site (ES/EN) with a language switch and browser language detection
- 🌗 Dark theme by default, with a light/dark toggle
- 📝 Publications written in Markdown, one file per language
- 🎤 Talks page grouped by month, with slides, recordings and event links
- 📺 Latest YouTube video, podcast episode and blog posts, refreshed by a manual GitHub Action
- ✉️ Contact page with Mailchimp newsletter signup
- 🍪 GDPR cookie banner and privacy policies for the site and its apps
- 📱 Responsive layout with a mobile menu
- ♿ Accessible markup (ARIA labels, alt text, keyboard navigation)

## 🛠️ Development

### Prerequisites

- Node.js 20+
- npm

### Commands

```bash
npm install            # Install dependencies
npm run dev            # Development server at http://localhost:3000
npm run build          # Static export to ./out
npm run lint           # ESLint
npm test               # Jest tests
npm run update:content # Refresh latest content (needs API keys, see .env.local.example)
```

## 📂 Project Structure

```
├── src/
│   ├── app/
│   │   ├── (entry)/page.tsx    # Redirects to /es or /en
│   │   ├── sitemap.ts
│   │   └── [locale]/           # Home, publications, talks, contact, apps, privacy, terms
│   ├── components/             # Navbar, Footer, HeroSection, ContentCard, CookieConsent, ...
│   ├── content/publications/   # Markdown articles (<slug>.es.md / <slug>.en.md)
│   ├── data/                   # content.json, talks.json, timeline.json
│   ├── lib/                    # Publications, talks and app document helpers
│   └── styles/globals.css      # Design tokens and component styles
├── messages/                   # es.json and en.json translations
├── public/                     # Images, CNAME and standalone static pages
├── scripts/                    # Content update and image optimization scripts
├── docs/                       # User stories and editorial records
└── .github/workflows/          # deploy.yml and update-content.yml
```

## 🎯 Design System

Colors are CSS variables defined in `src/styles/globals.css`.

| Token | Dark (default) | Light |
| --- | --- | --- |
| Background | `#10090b` | `#f2eeeb` |
| Text | `#f3eeeb` | `#20191a` |
| Accent | `#e76655` | `#a6382e` |

Typography uses Inter, with Georgia for the wordmark.

## 🚢 Deployment

Every push to `master` runs `.github/workflows/deploy.yml`, which installs dependencies, runs the tests, builds the static export and publishes `./out` to GitHub Pages.

The latest content is refreshed with the **Update Latest Content** workflow, which runs on demand and opens a pull request. See `API_SETUP.md` and `GITHUB_SECRETS_SETUP.md` for the required secrets.

## 🌐 Custom Domain

Served at [picon.dev](https://picon.dev), configured through `public/CNAME`.

## 📝 License

© 2025 Armando Picón. All rights reserved.

## 🔗 Social Links

- [GitHub](https://github.com/devpicon)
- [LinkedIn](https://linkedin.com/in/devpicon)
- [Twitter](https://twitter.com/devpicon)
- [YouTube](https://youtube.com/@devpicon)
- [Instagram](https://instagram.com/devpicon)

---

Built with ❤️ and code
