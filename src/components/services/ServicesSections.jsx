import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  Bot,
  Box,
  Check,
  ChevronDown,
  Cloud,
  Globe,
  Layers,
  MessageSquareMore,
  ShieldCheck,
  Smartphone,
  Users,
  Wrench,
} from 'lucide-react';
import { services } from '../../data/services';
import { siteConfig } from '../../data/siteConfig';
import { PageHero } from '../common/PageHero';
import { Container } from '../ui/Container';
import { Button } from '../ui/Button';
import { Reveal } from '../animations/Reveal';
import { CountUp } from '../animations/CountUp';
import { EditorialCard } from '../common/EditorialCard';
import { Service3DIllustration } from './Service3DIllustration';

const SERVICE_ICONS = { Globe, Smartphone, Bot, Cloud, Layers, ShieldCheck };
const ENGAGEMENT_MODELS = [
  {
    title: 'Fixed-scope project',
    description: 'Fixed price and milestones. Best for MVPs and websites.',
    icon: Box,
    tag: 'Milestones',
  },
  {
    title: 'Dedicated team',
    description: 'Engineers and a designer on your roadmap, month to month.',
    icon: Users,
    tag: 'Flexible team',
  },
  {
    title: 'Annual maintenance',
    description: 'Monitoring, patches and small improvements for live products.',
    icon: Wrench,
    tag: 'Ongoing care',
  },
];

export function ServicesHero() {
  const [expandedId, setExpandedId] = useState(null);
  const location = useLocation();
  const prefersReducedMotion = useReducedMotion();
  const scrollToService = (id) =>
    document
      .getElementById(id)
      ?.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'center' });

  useEffect(() => {
    const hashId = location.hash.replace('#', '');
    if (!hashId || !services.some((service) => service.id === hashId)) return undefined;
    setExpandedId(hashId);
    const timer = window.setTimeout(() => scrollToService(hashId), 120);
    return () => window.clearTimeout(timer);
  }, [location.hash]);

  return (
    <PageHero
      breadcrumb="Services"
      title="Six services,"
      accent="one team"
      description="One piece or the whole product. Same team start to finish."
    >
      <div className="mt-7 flex flex-wrap gap-2">
        {services.map((service) => {
          const NavIcon = SERVICE_ICONS[service.iconName] || Globe;
          return (
            <button
              key={service.id}
              type="button"
              onClick={() => {
                setExpandedId(service.id);
                scrollToService(service.id);
              }}
              className="inline-flex items-center gap-1.5 rounded-full border border-border-cyan/50 bg-bg-card/75 px-3 py-1.5 text-xs text-text-secondary"
            >
              <NavIcon className="h-3.5 w-3.5 text-brand-accessible" />
              {service.title}
            </button>
          );
        })}
      </div>
    </PageHero>
  );
}

export function ServicesGrid() {
  const [expandedId, setExpandedId] = useState(null);
  const location = useLocation();
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const hashId = location.hash.replace('#', '');
    if (!hashId || !services.some((service) => service.id === hashId)) return;
    setExpandedId(hashId);
  }, [location.hash]);

  return (
    <section className="relative py-14 sm:py-20">
      <Container>
        <div className="mx-auto flex max-w-6xl flex-col gap-8">
          {services.map((service, index) => {
            const isExpanded = expandedId === service.id;
            const isEven = index % 2 === 0;
            const CardIcon = SERVICE_ICONS[service.iconName] || Globe;
            return (
              <Reveal key={service.id} y={16}>
                <article
                  id={service.id}
                  aria-labelledby={`heading-${service.id}`}
                  className={`group relative overflow-hidden rounded-[2rem] border bg-bg-card/95 p-6 sm:p-8 lg:p-9 ${isExpanded ? 'border-brand-primary shadow-card-elevated' : 'border-border-cyan/40'}`}
                >
                  <div className="relative z-10 grid items-center gap-8 md:grid-cols-2 lg:grid-cols-12">
                    <div className={`lg:col-span-7 ${isEven ? 'lg:order-1' : 'lg:order-2'}`}>
                      <div className="inline-flex items-center gap-2 rounded-full border border-border-cyan/50 px-3.5 py-1.5 text-xs text-brand-accessible">
                        <CardIcon className="h-4 w-4" />
                        <span className="font-mono">
                          Service{' '}
                          <CountUp
                            end={index + 1}
                            duration={800}
                            delay={100 + index * 70}
                            padZero
                          />
                        </span>
                      </div>
                      <h2
                        id={`heading-${service.id}`}
                        className="mt-4 text-2xl font-extrabold sm:text-3xl lg:text-4xl"
                      >
                        {service.title}
                      </h2>
                      <p className="mt-3 max-w-xl text-text-secondary">
                        {service.shortDescription}
                      </p>
                      <div className="mt-5 flex flex-wrap gap-2">
                        {service.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-full border px-3 py-1 font-mono text-xs text-text-secondary"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                      <button
                        type="button"
                        onClick={() => setExpandedId(isExpanded ? null : service.id)}
                        aria-expanded={isExpanded}
                        className="mt-7 inline-flex w-fit items-center gap-2 rounded-full border border-border-cyan/60 px-5 py-2.5 text-sm font-semibold"
                      >
                        {isExpanded ? 'Hide details' : 'What we build'}
                        {isExpanded ? (
                          <ChevronDown className="h-4 w-4 rotate-180" />
                        ) : (
                          <ArrowRight className="h-4 w-4" />
                        )}
                      </button>
                    </div>
                    <div className={`lg:col-span-5 ${isEven ? 'lg:order-2' : 'lg:order-1'}`}>
                      <div className="mx-auto w-full max-w-sm rounded-3xl border border-border-cyan/30 p-4">
                        <Service3DIllustration type={service.illustrationType} />
                      </div>
                    </div>
                  </div>
                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: prefersReducedMotion ? 0 : 0.28 }}
                        className="relative z-10 overflow-hidden"
                      >
                        <div className="mt-8 border-t border-border-subtle pt-7">
                          <div className="grid gap-8 lg:grid-cols-3">
                            <div>
                              <h3 className="font-mono text-xs uppercase">Overview</h3>
                              <p className="mt-3 text-sm text-text-secondary">
                                {service.fullDescription}
                              </p>
                            </div>
                            <div>
                              <h3 className="font-mono text-xs uppercase">What's Included</h3>
                              <ul className="mt-3 space-y-2.5">
                                {service.features.map((feature) => (
                                  <li
                                    key={feature}
                                    className="flex gap-2.5 text-sm text-text-secondary"
                                  >
                                    <Check className="mt-0.5 h-4 w-4 text-brand-accessible" />
                                    {feature}
                                  </li>
                                ))}
                              </ul>
                            </div>
                            <div>
                              <h3 className="font-mono text-xs uppercase">Deliverables</h3>
                              <ul className="mt-3 space-y-2.5">
                                {service.deliverables.map((item) => (
                                  <li key={item} className="text-sm text-text-secondary">
                                    <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-brand-primary" />
                                    {item}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>
                          <div className="mt-8">
                            <Button to="/start-project" size="md">
                              Discuss {service.title}
                              <ArrowRight className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </article>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

export function ServicesEngagement() {
  return (
    <section className="border-t border-border-subtle bg-bg-secondary/60 py-14 sm:py-20">
      <Container>
        <Reveal>
          <div className="max-w-xl">
            <p className="font-mono text-xs uppercase tracking-widest text-brand-accessible">
              Ways to Work With Us
            </p>
            <h2 className="mt-2 text-display-md font-bold">Switch any time as you grow.</h2>
          </div>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {ENGAGEMENT_MODELS.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.06} className="h-full">
                <EditorialCard item={item} index={index} numberStyle="glow" />
              </Reveal>
            ))}
          </div>
          <div className="mt-10 flex flex-col items-start justify-between gap-6 rounded-3xl border border-border-cyan/60 bg-gradient-to-r from-brand-primary/15 via-bg-card/90 to-brand-bright/20 p-7 sm:flex-row sm:items-center sm:p-9">
            <div>
              <h2 className="text-xl font-bold sm:text-2xl">Have a product in mind?</h2>
              <p className="mt-1 text-sm text-text-secondary">{siteConfig.replyTimeText}.</p>
            </div>
            <div className="flex items-center gap-4">
              <Button to="/start-project" size="lg">
                Let&apos;s talk
                <ArrowRight className="h-4 w-4" />
              </Button>
              <MessageSquareMore className="hidden h-6 w-6 text-brand-accessible sm:block" />
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
