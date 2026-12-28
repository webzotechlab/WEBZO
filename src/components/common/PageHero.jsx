import { Home } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Container } from '../ui/Container';
import { InteractiveLogoParticles } from '../home/InteractiveLogoParticles';
import { HeroBackdrop } from '../home/HeroBackdrop';

/**
 * Shared hero for inner pages. Mirrors the home hero (HeroSection):
 * same water-ripple/aurora backdrop, spacing, headline styling and particle logo.
 * `withLake` is kept for backwards compatibility with existing callers but is no longer used.
 */
export function PageHero({
  breadcrumb,
  title,
  accent,
  description,
  children,
  // eslint-disable-next-line no-unused-vars
  withLake = false,
}) {
  return (
    <section className="relative overflow-hidden pb-16 pt-12 sm:pb-24 sm:pt-16 lg:pb-28 lg:pt-20">
      <HeroBackdrop />

      <Container className="relative z-10">
        <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs text-text-muted">
          <Link to="/" className="inline-flex items-center gap-1.5 transition-colors hover:text-brand-accessible">
            <Home className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Home</span>
          </Link>
          <span aria-hidden="true">/</span>
          <span className="font-medium text-text-primary">{breadcrumb}</span>
        </nav>

        <div className="grid items-center gap-12 md:grid-cols-2 md:gap-6 lg:grid-cols-12 lg:gap-10">
          <div className="md:col-span-1 lg:col-span-7">
            <h1 data-water-text className="text-display-xl font-extrabold text-text-primary">
              {title}
              {accent && <span className="block text-gradient-cyan">{accent}</span>}
            </h1>
            <p
              data-water-text
              className="mt-6 max-w-xl text-base leading-relaxed text-text-secondary sm:text-lg"
            >
              {description}
            </p>
            {children}
          </div>
          <div className="particle-logo-column flex items-center justify-center md:col-span-1 lg:col-span-5">
            <InteractiveLogoParticles />
          </div>
        </div>
      </Container>
    </section>
  );
}