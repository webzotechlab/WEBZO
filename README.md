# Webzo Tech Lab website (webzo.co.in)

A minimal, accessible, and smoothly animated website for a software development & digital product studio, built with React, Vite, Tailwind CSS, Redux Toolkit, Framer Motion, and React Router.

## Getting Started

Install dependencies manually and start the dev server:

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Deploy

Every push to `main` builds the site and publishes it to https://webzo.co.in through GitHub Pages (`.github/workflows/deploy.yml`). In the repository settings, Pages > Source must stay on **GitHub Actions**. Pull requests only run the build.

Files in `public/` are copied as they are. Do not delete these:

- `CNAME`: the custom domain
- `google*.html`: Google Search Console verification
- `assets/email/`: images used by the company's email signatures

## Configuration (`src/data/siteConfig.js`)

Phone, email, social links, WhatsApp number, domain, location and the contact form key live in `src/data/siteConfig.js`. Empty entries are hidden.

The contact form posts to Web3Forms, which emails contact@webzo.co.in. The access key is public by design: it can only send mail to that address.

## Editing Page Content

All copy and structured data live in `src/data/`:

- `services.js` — 6 services (the Hero `"6 Services"` stat is derived from `services.length`)
- `process.js` — 4 delivery steps
- `projects.js` — 3 concept project showcases
- `tech.js` — 16 technology tiles and tooltips
- `faq.js` — 4 FAQ items

Items marked with `draft: true` contain placeholder copy ready to be replaced with your final copy.

## Adding a page and SEO

GitHub Pages only serves files that exist, so after `vite build` the script `scripts/build-pages.js` writes one HTML file per route with its own title, description, canonical URL and structured data, plus `404.html` and `sitemap.xml`. When you add a route in `src/App.jsx`, add it to `src/data/seo.js` too, otherwise its direct link returns 404.
