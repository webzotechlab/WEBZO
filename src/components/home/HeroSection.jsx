import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
} from 'lucide-react';
import { Container } from '../ui/Container';
import { Button } from '../ui/Button';
import { InteractiveLogoParticles } from './InteractiveLogoParticles';
import { HeroBackdrop } from './HeroBackdrop';

const ROTATING_WORDS = ['websites', 'mobile apps', 'SaaS platforms', 'AI tools'];


export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();
  const [wordIndex, setWordIndex] = useState(0);
  const [charCount, setCharCount] = useState(ROTATING_WORDS[0].length);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion) return;

    const currentWord = ROTATING_WORDS[wordIndex];
    let delay = isDeleting ? 45 : 75;

    if (!isDeleting && charCount === currentWord.length) {
      delay = 1800;
    } else if (isDeleting && charCount === 0) {
      delay = 260;
    }

    const timer = window.setTimeout(() => {
      if (!isDeleting && charCount < currentWord.length) {
        setCharCount((c) => c + 1);
      } else if (!isDeleting && charCount === currentWord.length) {
        setIsDeleting(true);
      } else if (isDeleting && charCount > 0) {
        setCharCount((c) => c - 1);
      } else {
        setIsDeleting(false);
        setWordIndex((prev) => (prev + 1) % ROTATING_WORDS.length);
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [wordIndex, charCount, isDeleting, prefersReducedMotion]);

  const typedWord = ROTATING_WORDS[wordIndex].slice(0, charCount);

  return (
    <section className="relative overflow-hidden pb-16 pt-12 sm:pb-24 sm:pt-16 lg:pb-28 lg:pt-20">
      <HeroBackdrop />

      <Container className="relative z-10">
        <div className="grid items-center gap-12 md:grid-cols-2 md:gap-6 lg:grid-cols-12 lg:gap-10">
          {/* Left column: Copy & CTAs */}
          <div className="md:col-span-1 lg:col-span-7">
            <h1 data-water-text className="text-display-xl font-extrabold text-text-primary">
              <span className="sr-only">
                We build websites, mobile apps, SaaS platforms, and AI tools, engineered to last.
              </span>
              <span aria-hidden="true">
                We build
                <span className="block">
                  {prefersReducedMotion ? (
                    <span className="text-gradient-cyan">websites</span>
                  ) : (
                    <span aria-live="off" className="text-gradient-cyan">
                      {typedWord}
                      <span
                        className="ml-0.5 inline-block h-[0.85em] w-[3px] translate-y-[0.06em] animate-pulse bg-brand-accessible"
                        aria-hidden="true"
                      />
                    </span>
                  )}
                  <span>,</span>
                </span>
                engineered to last.
              </span>
            </h1>

            <p
              data-water-text
              className="mt-6 max-w-xl text-base leading-relaxed text-text-secondary sm:text-lg"
            >
              Web platforms, SaaS, mobile apps and AI automation. Fast, reliable and yours to own.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
              <Button to="/start-project" size="lg">
                <span>Get a Free Consultation</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button to="/work" variant="secondary" size="lg">
                Explore Our Work
              </Button>
            </div>
          </div>

          {/* Right column: Interactive Webzo particle logo */}
          <div className="particle-logo-column flex items-center justify-center md:col-span-1 lg:col-span-5">
            <InteractiveLogoParticles />
          </div>
        </div>


      </Container>
    </section>
  );
}
