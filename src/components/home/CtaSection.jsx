import { useReducedMotion } from 'framer-motion';
import { ArrowRight, Calendar } from 'lucide-react';
import { siteConfig } from '../../data/siteConfig';
import { Section } from '../ui/Section';
import { Button } from '../ui/Button';

export function CtaSection() {
  const prefersReducedMotion = useReducedMotion();
  const hasExternalBooking = Boolean(siteConfig.bookingLink);

  return (
    <Section id="cta" ariaLabelledBy="cta-heading" className="relative overflow-hidden">
      <div className="relative overflow-hidden rounded-3xl border border-border-cyan bg-bg-card px-6 py-14 text-center sm:px-12 sm:py-20">
        {/* Soft animated background wave */}
        <svg
          viewBox="0 0 1200 320"
          preserveAspectRatio="none"
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 h-full w-full opacity-20 ${
            prefersReducedMotion ? '' : 'animate-wave-drift'
          }`}
        >
          <path
            d="M0,192 C320,280 560,96 900,176 C1050,210 1140,160 1200,144 L1200,320 L0,320 Z"
            fill="url(#cta-wave-grad)"
          />
          <defs>
            <linearGradient id="cta-wave-grad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="var(--brand-primary)" stopOpacity="0.35" />
              <stop offset="100%" stopColor="var(--brand-dark)" stopOpacity="0.1" />
            </linearGradient>
          </defs>
        </svg>

        <div className="relative mx-auto max-w-2xl">
          <h2
            id="cta-heading"
            className="text-display-lg font-extrabold tracking-tight text-text-primary"
          >
            Have a product in mind?
          </h2>
          <p className="mt-4 text-base text-text-secondary sm:text-lg">
            We reply within 2 business hours.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
            <Button
              to="/start-project"
              size="lg"
              className={prefersReducedMotion ? '' : 'animate-pulse-soft'}
            >
              <span>Let&apos;s Talk</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>

            {hasExternalBooking ? (
              <Button
                href={siteConfig.bookingLink}
                target="_blank"
                rel="noopener noreferrer"
                variant="secondary"
                size="lg"
              >
                <Calendar className="h-4 w-4" aria-hidden="true" />
                <span>Book a 15-minute Call</span>
              </Button>
            ) : (
              <Button to="/start-project" variant="secondary" size="lg">
                <Calendar className="h-4 w-4" aria-hidden="true" />
                <span>Book a 15-minute Call</span>
              </Button>
            )}
          </div>
        </div>
      </div>
    </Section>
  );
}
