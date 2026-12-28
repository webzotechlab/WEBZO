import { CheckCircle2 } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { Seo } from '../components/common/Seo';
import { PageTransition } from '../components/animations/PageTransition';
import { Container } from '../components/ui/Container';
import { Section } from '../components/ui/Section';
import { ContactForm } from '../components/common/ContactForm';

const EXPECTATIONS = [
  'Reply within 2 business hours (Mon–Sat, 9 AM–6 PM IST)',
  'Discovery call to clarify scope and technical constraints',
  'Fixed-scope milestone estimate or sprint plan',
  `Every project includes ${siteConfig.bugFixDays} days of free bug fixes after launch`,
];

export default function StartProject() {
  return (
    <PageTransition>
      <Seo
        title="Start a Project"
        path="/start-project"
        description="Tell us about your web platform, mobile app, SaaS, or AI automation project. We reply within 2 business hours."
      />

      <section className="border-b border-border-subtle bg-bg-secondary py-16 sm:py-24">
        <Container>
          <p className="font-mono text-xs font-medium uppercase tracking-widest text-brand-accessible">
            Start a Project
          </p>
          <h1 className="mt-3 max-w-3xl text-display-lg font-extrabold text-text-primary">
            Tell us what you&apos;re building.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-text-secondary sm:text-lg">
            Share your goals, timeline, and budget range. We&apos;ll review your brief and reply within 2 business hours.
          </p>
        </Container>
      </section>

      <Section>
        <div className="grid gap-10 md:grid-cols-2 md:gap-6 lg:grid-cols-12">
          <div className="rounded-2xl border border-border-subtle bg-bg-card p-6 sm:p-8 md:col-span-1 lg:col-span-8">
            <h2 className="mb-6 text-xl font-bold text-text-primary">Project Brief</h2>
            <ContactForm />
          </div>

          <aside className="space-y-6 md:col-span-1 lg:col-span-4">
            <div className="rounded-2xl border border-border-subtle bg-bg-card p-6">
              <h2 className="text-lg font-bold text-text-primary">What Happens Next</h2>
              <ul className="mt-4 space-y-3.5">
                {EXPECTATIONS.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-text-secondary">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-accessible" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </Section>
    </PageTransition>
  );
}
