import { motion, useReducedMotion } from 'framer-motion';
import { Clock, Code2, Layers, ShieldCheck } from 'lucide-react';
import { services } from '../../data/services';
import { siteConfig } from '../../data/siteConfig';
import { Container } from '../ui/Container';
import { CountUp } from '../animations/CountUp';

const HERO_STATS = [
  {
    label: 'Services',
    value: services.length,
    suffix: '',
    detail: 'Web, mobile, SaaS & AI',
    icon: Layers,
    duration: 1300,
    highlight: false,
  },
  {
    label: 'Reply time',
    value: siteConfig.replyTimeHours,
    suffix: ' hrs',
    detail: 'Mon–Sat, 9 AM–6 PM IST',
    icon: Clock,
    duration: 1400,
    highlight: false,
  },
  {
    label: 'Free bug fixes',
    value: siteConfig.bugFixDays,
    suffix: ' days',
    detail: 'Included after launch',
    icon: ShieldCheck,
    duration: 1550,
    highlight: false,
  },
  {
    label: 'Code ownership',
    value: 100,
    suffix: '%',
    detail: 'Yours to own & scale',
    icon: Code2,
    duration: 1700,
    highlight: true,
  },
];

export function StatsStripSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="relative pb-16 mt-2 sm:pb-20">
      <Container>
        <dl className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-5 lg:grid-cols-4 lg:gap-5">
          {HERO_STATS.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.4,
                  delay: prefersReducedMotion ? 0 : idx * 0.08,
                }}
                className="group relative overflow-hidden rounded-2xl border border-border-subtle bg-bg-card/85 p-4 backdrop-blur transition-all duration-200 hover:-translate-y-0.5 hover:border-border-cyan hover:shadow-card-elevated sm:p-5"
              >
                <div className="flex items-center justify-between gap-2">
                  <dt className="text-xs font-medium text-text-muted sm:text-sm">
                    {stat.label}
                  </dt>
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-border-subtle bg-bg-secondary text-brand-accessible transition-colors group-hover:border-border-cyan group-hover:bg-brand-primary/10">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>

                <dd
                  className={`mt-3 font-mono text-2xl font-extrabold sm:text-3xl ${
                    stat.highlight ? 'text-gradient-cyan' : 'text-text-primary'
                  }`}
                >
                  <CountUp
                    end={stat.value}
                    duration={stat.duration}
                    delay={200 + idx * 160}
                    suffix={stat.suffix}
                  />
                </dd>

                <p className="mt-1.5 text-xs text-text-secondary">{stat.detail}</p>
              </motion.div>
            );
          })}
        </dl>
      </Container>
    </section>
  );
}