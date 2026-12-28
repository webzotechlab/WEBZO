import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, MessageCircleQuestion, Minus, Plus } from 'lucide-react';
import { faqItems } from '../../data/faq';
import { siteConfig } from '../../data/siteConfig';
import { Section } from '../ui/Section';
import { SectionHeading } from '../ui/SectionHeading';

export function FaqSection() {
  const [openId, setOpenId] = useState(faqItems[0]?.id || null);
  const prefersReducedMotion = useReducedMotion();

  const toggleItem = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  const hasEmail = Boolean(siteConfig.email);

  return (
    <Section
      id="faq"
      variant="secondary"
      ariaLabelledBy="faq-heading"
      className="relative overflow-hidden"
    >
      {/* Ambient backdrop glows so frosted glass cards refract depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-1/4 h-80 w-80 rounded-full bg-brand-primary/15 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-10 h-96 w-96 rounded-full bg-brand-dark/20 blur-[120px]"
      />

      <div className="relative">
        <SectionHeading
          id="faq-heading"
          eyebrow="FAQ"
          title="Frequently Asked Questions"
          description="Clear answers on project timelines, code ownership, pricing models, and post-launch support."
          align="center"
        />

        {/* Structure like Image 2: Left CTA card + Right stacked FAQ accordions */}
        <div className="grid gap-6 md:grid-cols-2 md:gap-6 lg:grid-cols-12 lg:items-stretch">
          {/* Left Column: Frosted-Glass CTA Card */}
          <aside className="relative flex flex-col items-center justify-between overflow-hidden rounded-3xl border border-border-cyan/50 bg-bg-card/50 p-8 text-center backdrop-blur-xl shadow-[0_16px_48px_-12px_rgba(0,0,0,0.28),inset_0_1px_0_rgba(255,255,255,0.14)] md:col-span-1 lg:col-span-4">
            {/* Subtle internal glass sheen */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-br from-brand-primary/15 via-transparent to-brand-dark/15"
            />

            <div className="relative flex flex-col items-center pt-2">
              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-border-cyan/60 bg-brand-primary/15 text-brand-accessible shadow-cyan-glow backdrop-blur-md">
                <MessageCircleQuestion className="h-8 w-8" aria-hidden="true" />
              </div>

              <h3 className="text-xl font-bold tracking-tight text-text-primary sm:text-2xl">
                Do you have more questions?
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-text-secondary">
                Have more questions about scope, architecture, or timelines? We’re here to help with clear, honest guidance.
              </p>

              {siteConfig.replyTimeText && (
                <span className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-border-subtle/80 bg-bg-main/40 px-3 py-1 font-mono text-[11px] text-text-muted backdrop-blur-sm">
                  <span className="h-1.5 w-1.5 rounded-full bg-brand-primary" />
                  {siteConfig.replyTimeText}
                </span>
              )}
            </div>

            <div className="relative mt-8 w-full">
              {hasEmail ? (
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-brand-primary px-6 py-3 text-sm font-semibold text-[#0b1014] shadow-cyan-glow transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-bright"
                >
                  <span>Direct Mail</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              ) : (
                <Link
                  to="/contact"
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-brand-primary px-6 py-3 text-sm font-semibold text-[#0b1014] shadow-cyan-glow transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-bright"
                >
                  <span>Direct Mail</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              )}
            </div>
          </aside>

          {/* Right Column: Frosted-Glass Stacked Accordion Bars (Style like Image 1) */}
          <div className="flex flex-col justify-center space-y-3.5 md:col-span-1 lg:col-span-8">
            {faqItems.map((item, index) => {
              const isOpen = openId === item.id;
              const buttonId = `faq-btn-${item.id}`;
              const panelId = `faq-panel-${item.id}`;

              return (
                <div
                  key={item.id}
                  className={`rounded-2xl border backdrop-blur-xl transition-all duration-300 ${
                    isOpen
                      ? 'border-border-cyan/80 bg-bg-card/75 shadow-[0_12px_36px_-10px_rgba(9,202,219,0.2),inset_0_1px_0_rgba(255,255,255,0.16)]'
                      : 'border-border-subtle/80 bg-bg-card/45 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] hover:border-border-cyan/50 hover:bg-bg-card/65'
                  }`}
                >
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggleItem(item.id)}
                      className="flex min-h-[60px] w-full items-center justify-between gap-4 px-6 py-4 text-left text-base font-semibold text-text-primary transition-colors hover:text-brand-accessible sm:px-7 sm:py-5 sm:text-lg"
                    >
                      <span className="flex items-baseline gap-2.5">
                        <span className="font-mono text-sm font-medium text-brand-accessible">
                          {index + 1}.
                        </span>
                        <span>{item.question}</span>
                      </span>

                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition-colors ${
                          isOpen
                            ? 'border-border-cyan bg-brand-primary/15 text-brand-accessible'
                            : 'border-border-subtle/70 bg-bg-main/30 text-text-secondary'
                        }`}
                        aria-hidden="true"
                      >
                        {isOpen ? (
                          <Minus className="h-4 w-4" />
                        ) : (
                          <Plus className="h-4 w-4" />
                        )}
                      </span>
                    </button>
                  </h3>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        initial={prefersReducedMotion ? false : { height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={prefersReducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                        transition={{ duration: prefersReducedMotion ? 0 : 0.24, ease: 'easeInOut' }}
                        className="overflow-hidden"
                      >
                        <p className="px-6 pb-5 pl-12 text-sm leading-relaxed text-text-secondary sm:px-7 sm:pb-6 sm:pl-14 sm:text-base">
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </Section>
  );
}
