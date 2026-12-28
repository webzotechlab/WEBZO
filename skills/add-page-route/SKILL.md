---
name: add-page-route
description: Create a new page component in src/pages/ and register its lazy-loaded route in src/App.jsx. Use whenever adding a new top-level route, marketing page, or legal/info page to the WEBZO site.
---

# Add a New Page & Lazy Route

## When to use
- Adding a new route (e.g., `/pricing`, `/careers`, `/case-studies`) to the React Router app (`src/App.jsx`).
- **Do NOT use** for adding a section inside an existing page (add to `src/components/home/` or the target page instead) or editing static copy (edit `src/data/`).

## Prerequisites
Read these files first:
- `PROJECT.md` — architecture, routing, and theme conventions.
- `src/App.jsx` — lazy route imports and `<Routes>` order.
- `src/pages/About.jsx` or `src/pages/Contact.jsx` — standard hero (`MistyLakeBackdrop` + `InteractiveLogoParticles`), `PageTransition`, `Seo`, and `Section` structure.
- `src/components/layout/Header.jsx` — `HEADER_LINKS` if the page belongs in top navigation.

## Steps
1. **Create the page file** at `src/pages/<PageName>.jsx` with a `default` export (see `src/pages/About.jsx`, `src/pages/Work.jsx`).
2. **Wrap the page** in `<PageTransition>` and render `<Seo title="..." path="/<slug>" description="..." />` first (see `src/components/common/Seo.jsx`, `src/pages/StartProject.jsx`).
3. **Build the hero and sections** using `Container`, `Section`, `Reveal`, and theme tokens (`bg-bg-main`, `bg-bg-card`, `text-text-primary`, `border-border-subtle`) defined in `src/styles/index.css` and `tailwind.config.js`.
4. **Register the lazy route** in `src/App.jsx`:
   - Add `const <PageName> = lazy(() => import('./pages/<PageName>'));` above `export default function App()`.
   - Add `<Route path="/<slug>" element={<<PageName> />} />` before `<Route path="*" element={<NotFound />} />`.
5. **Add navigation links (if public)** in `HEADER_LINKS` (`src/components/layout/Header.jsx`); `Footer.jsx` and `NavigationOverlay.jsx` may also list links (`TODO: confirm` exact link arrays in `Footer.jsx` / `NavigationOverlay.jsx` before editing).
6. **Add the page to `src/data/seo.js`** (title, description, priority). Without it the direct link returns 404 on GitHub Pages.
7. **Verify the build** using the real script from `package.json`:
   ```bash
   npm run build
   ```

## Template

```jsx
import { Home } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Seo } from '../components/common/Seo';
import { PageTransition } from '../components/animations/PageTransition';
import { Container } from '../components/ui/Container';
import { Section } from '../components/ui/Section';
import { MistyLakeBackdrop } from '../components/process/ProcessVisuals';
import { InteractiveLogoParticles } from '../components/home/InteractiveLogoParticles';

export default function ExamplePage() {
  return (
    <PageTransition>
      <Seo
        title="Example"
        path="/example"
        description="Concise meta description for the Example page."
      />

      <section className="relative overflow-hidden border-b border-border-subtle pb-16 pt-10 sm:pb-20 sm:pt-14">
        <div className="pointer-events-none absolute inset-0 bg-tech-grid opacity-75" aria-hidden="true" />
        <MistyLakeBackdrop />
        <Container className="relative z-10">
          <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs text-text-muted">
            <Link to="/" className="inline-flex items-center gap-1.5 hover:text-brand-accessible">
              <Home className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Home</span>
            </Link>
            <span aria-hidden="true">/</span>
            <span className="font-medium text-text-primary">Example</span>
          </nav>

          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-7">
              <h1 className="text-display-xl font-extrabold tracking-tight text-text-primary">
                Headline <span className="block text-gradient-cyan">Accent</span>
              </h1>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-text-secondary sm:text-lg">
                Supporting subtitle copy.
              </p>
            </div>
            <div className="flex items-center justify-center lg:col-span-5">
              <InteractiveLogoParticles />
            </div>
          </div>
        </Container>
      </section>

      <Section>
        <div className="rounded-2xl border border-border-subtle bg-bg-card p-6 sm:p-8">
          <h2 className="text-xl font-bold text-text-primary">Section Title</h2>
          <p className="mt-2 text-sm text-text-secondary">Page content.</p>
        </div>
      </Section>
    </PageTransition>
  );
}
```

## Checklist
- [ ] `src/pages/<PageName>.jsx` uses `export default function <PageName>()` (unless named-export mapped like `src/pages/Legal.jsx`).
- [ ] `<Seo />` includes `title`, `path`, and `description`.
- [ ] `<Route>` is placed before `<Route path="*" element={<NotFound />} />` in `src/App.jsx`.
- [ ] Styles use theme tokens (`bg-bg-*`, `text-text-*`, `border-border-*`) so both light and dark modes work.
- [ ] `npm run build` exits with code `0`.

## Common mistakes
- **Placing the route after `*`:** Catch-all `<Route path="*" element={<NotFound />} />` in `src/App.jsx` will intercept the URL if placed above the new route.
- **Using named exports without mapping:** `React.lazy(() => import('./pages/Foo'))` requires a `default` export (see `src/pages/Legal.jsx` for the `.then((m) => ({ default: m.ExportName }))` workaround).
- **Hardcoding light-only colors:** Hardcoding `bg-white` or `text-gray-900` breaks `[data-theme='dark']` defined in `src/styles/index.css`.
- **Skipping `PageTransition`:** Breaks consistent route transitions and motion config inherited from `<MotionConfig reducedMotion="user">` in `src/App.jsx`.
