# WEBZO — Studio Website (`studio-website`)

## 1. Overview

- **What it is:** A client-rendered React single-page application (SPA) for **WEBZO** (Webzo Tech Lab), a digital product and software engineering studio in India (see `package.json`, `README.md`, `src/data/siteConfig.js`).
- **Problem it solves:** Presents the studio's engineering services, 4-stage delivery process, concept project architectures, technology stack, and project inquiry intake in a fast, accessible, dark/light-themed web application without agency bloat (see `README.md`, `src/pages/About.jsx`).
- **Who uses it:** Prospective clients evaluating WEBZO's services, process, and concept work, and studio maintainers configuring branding, contact channels, and copy in `src/data/` (see `README.md`, `src/data/siteConfig.js`).

---

## 2. Tech Stack

- **Language & Module System:** JavaScript (ES Modules, JSX) (see `package.json`).
- **UI Framework:** React `^18.3.1`, React DOM `^18.3.1` (see `package.json`, `src/main.jsx`).
- **Build Tool:** Vite `^5.4.10` with `@vitejs/plugin-react` `^4.3.3` and manual Rollup chunk splitting for `vendor`, `motion`, and `redux` (see `package.json`, `vite.config.js`).
- **Routing:** `react-router-dom` `^6.28.0` (`BrowserRouter`, lazy-loaded routes via `React.lazy` and `Suspense`) (see `package.json`, `src/App.jsx`).
- **State Management:** `@reduxjs/toolkit` `^2.3.0` and `react-redux` `^9.1.2` (see `package.json`, `src/store/index.js`).
- **Styling:** Tailwind CSS `^3.4.14`, PostCSS `^8.4.47`, Autoprefixer `^10.4.20`, and CSS custom properties for dark/light theming (see `package.json`, `tailwind.config.js`, `postcss.config.js`, `src/styles/index.css`).
- **Animation & Visuals:** `framer-motion` `^11.11.11`, `react-parallax-tilt` `^1.7.248`, and `lucide-react` `^0.454.0` icons (see `package.json`).
- **SEO / Metadata:** `react-helmet-async` `^2.0.5` via `<Seo />` (see `package.json`, `src/components/common/Seo.jsx`).
- **Database:** None; all content is static JS modules in `src/data/`, and form submissions `POST` JSON to an external endpoint if configured (see `src/data/siteConfig.js`, `src/utils/submitInquiry.js`).
- **Deployment:** GitHub Actions workflow publishing to GitHub Pages (webzo.co.in) on push to `main` (see `.github/workflows/deploy.yml`).

---

## 3. Architecture

The app boots in `src/main.jsx`, mounting `<App />` into `#root` (see `index.html`, `src/main.jsx`). `<App />` wraps the route tree in four top-level providers: Redux `<Provider>`, `<HelmetProvider>`, `<MotionConfig reducedMotion="user">`, and `<BrowserRouter>` (see `src/App.jsx`).

Inside `<BrowserRouter>`, `<Layout />` renders the persistent `<Header />`, `<NavigationOverlay />`, `<main id="main-content">`, `<Footer />`, and `<HelpWidget />` around lazy-loaded page components (see `src/App.jsx`, `src/components/layout/Layout.jsx`):

- `/` → `Home` (lazy-loads lower sections: `ConceptProjectsSection`, `TechStackSection`, `CtaSection`, `FaqSection`) (see `src/pages/Home.jsx`)
- `/services` → `Services` (see `src/App.jsx`, `src/pages/Services.jsx`)
- `/process` → `Process` (see `src/App.jsx`, `src/pages/Process.jsx`)
- `/work` → `Work` (see `src/App.jsx`, `src/pages/Work.jsx`)
- `/about` → `About` (see `src/App.jsx`, `src/pages/About.jsx`)
- `/contact` → `Contact` (see `src/App.jsx`, `src/pages/Contact.jsx`)
- `/start-project` → `StartProject` (see `src/App.jsx`, `src/pages/StartProject.jsx`)
- `/privacy`, `/terms` → `PrivacyPolicy`, `TermsConditions` (see `src/App.jsx`, `src/pages/Legal.jsx`)
- `*` → `NotFound` (see `src/App.jsx`, `src/pages/NotFound.jsx`)

---

## 4. Folder Structure

```text
.
├── .github/workflows/       # CI/CD workflow publishing to GitHub Pages on push to main
├── public/                  # Static assets served at root (favicon.svg, robots.txt, sitemap.xml)
├── src/
│   ├── assets/              # Bundled image assets (webzo-logo.png)
│   ├── components/
│   │   ├── animations/      # Motion wrappers (CountUp, PageTransition, Reveal)
│   │   ├── common/          # Shared feature components (ContactForm, HelpWidget, LogoMark, ProjectCard, Seo)
│   │   ├── home/            # Home page sections and InteractiveLogoParticles
│   │   ├── layout/          # Global chrome (Header, Footer, Layout)
│   │   ├── navigation/      # Fullscreen navigation overlay (NavigationOverlay)
│   │   ├── process/         # Process page visuals (MistyLakeBackdrop)
│   │   ├── services/        # Service 3D-style illustrations (Service3DIllustration)
│   │   └── ui/              # Design-system primitives (Badge, Button, Card, Container, Section, SectionHeading, Skeletons)
│   ├── data/                # Static content & configuration (siteConfig, services, process, projects, tech, faq)
│   ├── features/            # Redux Toolkit slices (navigation, theme, ui)
│   ├── hooks/               # Custom React hooks (useDeviceCapabilities)
│   ├── pages/               # Route-level page components (Home, Services, Process, Work, About, Contact, StartProject, Legal, NotFound)
│   ├── store/               # Redux store configuration
│   ├── styles/              # Global CSS, Tailwind layers, and CSS theme variables
│   └── utils/               # Utility functions (submitInquiry)
├── index.html               # HTML shell with Google Fonts and pre-paint theme script
├── package.json             # Dependencies and npm scripts
├── postcss.config.js        # PostCSS plugins (tailwindcss, autoprefixer)
├── tailwind.config.js       # Tailwind theme tokens, custom font sizes, shadows, and animations
└── vite.config.js           # Vite configuration and manual Rollup chunking
```

---

## 5. Core Features

1. **Dark / Light Theme Switching:**
   - Pre-paint inline script in `index.html` reads `localStorage.getItem('studio_theme')` (default `'light'`) and sets `data-theme` on `<html>` plus `<meta name="theme-color">` to prevent flash of wrong theme (see `index.html`).
   - `themeSlice` manages `mode` (`'light' | 'dark'`) and syncs changes to `document.documentElement`, `<meta name="theme-color">`, and `localStorage` (see `src/features/theme/themeSlice.js`).
   - CSS variables in `src/styles/index.css` and Tailwind `darkMode: ['selector', '[data-theme="dark"]']` drive theme colors (see `src/styles/index.css`, `tailwind.config.js`).

2. **Navigation, Scroll Tracking & Accessibility:**
   - `Layout` attaches a passive `scroll` listener to dispatch `setHeaderScrolled` (`y > 24`) and `setShowBackToTop` (`y > 420`) to `uiSlice` (see `src/components/layout/Layout.jsx`, `src/features/ui/uiSlice.js`).
   - Route changes scroll to hash targets or top, and move focus to `<main id="main-content">` after initial render; a "Skip to main content" link is provided (see `src/components/layout/Layout.jsx`).
   - `navigationSlice` controls `isOverlayOpen` for `<NavigationOverlay />` (see `src/features/navigation/navigationSlice.js`, `src/components/navigation/NavigationOverlay.jsx`).

3. **Interactive Concept Work Showcase (`/work`):**
   - `Work` renders category filter pills (`All`, `E-commerce`, `SaaS`, `AI`) and an auto-advancing project carousel backed by `src/data/projects.js` (see `src/pages/Work.jsx`, `src/data/projects.js`).
   - Carousel controls allow manual navigation and pausing; rotation pauses during interaction and respects `useReducedMotion()`. Each slide presents KPI metrics, Problem vs. Solution cards, tech stack pills, and an editorial quote (see `src/pages/Work.jsx`).

4. **Inquiry & Contact Forms (`/contact`, `/start-project`):**
   - `ContactForm` validates `name`, `email` (regex), and `message` (minimum 10 characters), ignores submissions if the hidden `website` honeypot field is filled, and supports optional `phone` and `company` fields via `showExtendedFields` (see `src/components/common/ContactForm.jsx`).
   - `Contact` pairs direct Email/Phone/WhatsApp cards, a 4-step "What happens next" timeline, and a "Where we are" card with `<ContactForm compact showExtendedFields />` (see `src/pages/Contact.jsx`).

5. **Per-Route SEO & Motion Accessibility:**
   - `<Seo />` sets `<title>`, `<meta name="description">`, Open Graph, Twitter cards, and optional `<link rel="canonical">` when `siteConfig.productionDomain` is set (see `src/components/common/Seo.jsx`, `src/data/siteConfig.js`).
   - `useDeviceCapabilities` checks `(hover: hover) and (pointer: fine)` and `useReducedMotion()` to disable tilt effects on touch or reduced-motion devices (see `src/hooks/useDeviceCapabilities.js`).

---

## 6. Data Flow

**Example: Submitting a Contact / Project Inquiry**

1. User fills fields in `<ContactForm />` on `/contact` or `/start-project` and clicks **Send Inquiry** (see `src/pages/Contact.jsx`, `src/pages/StartProject.jsx`, `src/components/common/ContactForm.jsx`).
2. `handleSubmit` in `ContactForm` checks the `website` honeypot field and runs `validate(values)`; on validation errors, it focuses the first invalid input (`name`, `email`, or `message`) (see `src/components/common/ContactForm.jsx`).
3. Validated fields (`name`, `email`, optional `phone`/`company`, `projectType`, `budgetRange`, `message`) are passed to `submitInquiry(payload)` (see `src/components/common/ContactForm.jsx`, `src/utils/submitInquiry.js`).
4. `submitInquiry` resolves `endpoint` from `siteConfig.formEndpoint || import.meta.env.VITE_FORM_ENDPOINT` (see `src/utils/submitInquiry.js`).
   - If empty, it returns `{ ok: false, status: 'not_configured', message: ... }` without faking success (see `src/utils/submitInquiry.js`).
   - Otherwise, it sends `fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(payload) })` and returns `{ ok: true, status: 'sent', ... }` or `{ ok: false, status: 'error', ... }` (see `src/utils/submitInquiry.js`).
5. `ContactForm` updates `submitResult` (rendered in a `role="status" aria-live="polite"` banner) and resets form values when `result.ok` is `true` (see `src/components/common/ContactForm.jsx`).

---

## 7. Setup

### Commands (from `package.json` and `README.md`)

- **Install dependencies:**
  ```bash
  npm install
  ```
- **Run development server:**
  ```bash
  npm run dev
  ```
- **Build for production:**
  ```bash
  npm run build
  ```
- **Preview production build:**
  ```bash
  npm run preview
  ```
- **Test command:** No test runner or `test` script is configured in `package.json` (`TODO: confirm` if tests are planned).

### Environment Variables

- `VITE_FORM_ENDPOINT`: Optional form submission endpoint URL read via `import.meta.env.VITE_FORM_ENDPOINT` (fallback to `siteConfig.formEndpoint`) (see `README.md`, `src/utils/submitInquiry.js`).
- CI/CD deployment needs no secrets (GitHub Pages).

---

## 8. Conventions

- **File & Component Naming:** React components use `PascalCase.jsx` (e.g., `ContactForm.jsx`, `ProjectCard.jsx`); data modules, hooks, slices, and utilities use `camelCase.js` (e.g., `siteConfig.js`, `useDeviceCapabilities.js`, `themeSlice.js`, `submitInquiry.js`) (see `src/`).
- **Exports:** Page components in `src/pages/` are default-exported for `React.lazy` (except `Legal.jsx`, which exports named `PrivacyPolicy` and `TermsConditions` mapped in `src/App.jsx`); shared components and UI primitives use named exports (see `src/App.jsx`, `src/pages/Legal.jsx`, `src/components/common/Seo.jsx`).
- **Branching:** GitHub Actions deploy workflow triggers on push to `main` (see `.github/workflows/deploy.yml`).
- **Linting / Formatting / Commit Format:** No ESLint, Prettier, or commitlint config files exist in the repo (`TODO: confirm`).

---

## 9. Known Limitations and Open Questions

- **Client-side SEO:** Because this is a client-rendered Vite SPA, crawlers that do not execute JavaScript only see base `index.html` metadata unless prerendering (e.g., `vite-plugin-ssg` or `vite-prerender-plugin`) is added (see `README.md`, `index.html`).
- **Unconfigured `siteConfig` Placeholders:** `phone`, `email`, `socialLinks` (`github`, `linkedin`, `x`), `productionDomain`, `formEndpoint`, `bookingLink`, and `whatsappNumber` are empty strings in `src/data/siteConfig.js`, while `Contact.jsx` and `About.jsx` currently fall back to hardcoded studio details (`contact@webzo.co.in`, `+91 63530 02399`) (see `src/data/siteConfig.js`, `src/pages/Contact.jsx`, `src/pages/About.jsx`).
- **Draft Content & Legal Placeholders:** `projects.js`, `siteConfig.footerDescription`, and `Legal.jsx` contain `draft: true` or draft legal placeholder text that must be reviewed before production launch (see `src/data/projects.js`, `src/data/siteConfig.js`, `src/pages/Legal.jsx`).
- **No Automated Tests:** No unit, integration, or E2E test suite is present in `package.json` (`TODO: confirm`).

---

## Unverified items

- Runtime behavior of `HelpWidget.jsx`, `Header.jsx`, `Footer.jsx`, `Services.jsx`, and `Home.jsx` lower sections was not read line-by-line in this documentation pass (`TODO: confirm` internal implementation details if needed).
- Contents of `.env.local` were intentionally not read per security rules (`TODO: confirm` which env vars are populated locally).
