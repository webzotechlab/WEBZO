import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowUpRight,
  CheckCircle2,
  Code2,
  Layers,
  Play,
  ShieldCheck,
  Sparkles,
  Zap,
} from 'lucide-react';
import { Section } from '../ui/Section';
import { CountUp } from '../animations/CountUp';
import { Reveal } from '../animations/Reveal';

const PILLAR_ICONS = [
  { icon: Code2, label: 'Clean Code' },
  { icon: ShieldCheck, label: 'Full Ownership' },
  { icon: Zap, label: 'Fast Builds' },
  { icon: Layers, label: 'Weekly Demos' },
];

const floatTransition = (duration = 4, delay = 0) => ({
  duration,
  delay,
  repeat: Infinity,
  ease: 'easeInOut',
});

export function WhyUsSection() {
  const prefersReducedMotion = useReducedMotion();

  const cardHover = prefersReducedMotion
    ? undefined
    : { y: -5, transition: { type: 'spring', stiffness: 280, damping: 22 } };

  return (
    <Section id="why-us" ariaLabelledBy="why-us-heading" className="py-14 sm:py-20">
      <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2 lg:grid-cols-12 lg:grid-rows-[minmax(165px,auto)_minmax(155px,auto)_minmax(175px,auto)]">
        {/* 1. Top-Left (Cols 1-4, Row 1): 100% Code Ownership + Orbiting Nodes */}
        <Reveal className="md:col-span-1 lg:col-start-1 lg:col-end-5 lg:row-start-1 lg:row-end-2">
          <motion.div
            whileHover={cardHover}
            className="group relative flex h-full min-h-[175px] flex-col justify-between overflow-hidden rounded-3xl border border-border-subtle bg-bg-card p-6 transition-colors duration-300 hover:border-border-cyan hover:shadow-card-elevated"
          >
            <div className="relative z-10 max-w-[55%]">
              <p className="text-4xl font-extrabold tracking-tight text-text-primary sm:text-5xl">
                <CountUp end={100} suffix="%" />
              </p>
              <p className="mt-1.5 text-sm font-medium text-text-secondary">
                Code &amp; IP ownership
              </p>
            </div>

            <Link
              to="/about"
              aria-label="Learn about code ownership"
              className="relative z-10 mt-4 inline-flex h-9 w-9 items-center justify-center rounded-full border border-border-subtle bg-bg-secondary text-text-primary transition-colors group-hover:border-border-cyan group-hover:bg-brand-primary/15 group-hover:text-brand-accessible"
            >
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            {/* Decorative concentric rings + floating tech nodes */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-4 top-1/2 h-44 w-44 -translate-y-1/2"
            >
              <motion.div
                animate={prefersReducedMotion ? undefined : { rotate: 360 }}
                transition={
                  prefersReducedMotion
                    ? undefined
                    : { duration: 28, repeat: Infinity, ease: 'linear' }
                }
                className="absolute inset-0 rounded-full border border-dashed border-border-cyan/60"
              />
              <motion.div
                animate={prefersReducedMotion ? undefined : { rotate: -360 }}
                transition={
                  prefersReducedMotion
                    ? undefined
                    : { duration: 22, repeat: Infinity, ease: 'linear' }
                }
                className="absolute inset-5 rounded-full border border-dashed border-border-subtle"
              />
              <div className="absolute inset-10 rounded-full bg-brand-primary/10 blur-md" />
              <motion.span
                animate={prefersReducedMotion ? undefined : { y: [0, -4, 0] }}
                transition={prefersReducedMotion ? undefined : floatTransition(3.6, 0)}
                className="absolute left-1 top-7 rounded-full border border-border-subtle bg-bg-elevated px-2.5 py-1 font-mono text-[10px] font-semibold text-text-primary shadow-sm"
              >
                React
              </motion.span>
              <motion.span
                animate={prefersReducedMotion ? undefined : { y: [0, 4, 0] }}
                transition={prefersReducedMotion ? undefined : floatTransition(4.2, 0.4)}
                className="absolute right-8 top-6 rounded-full border border-border-cyan bg-brand-primary/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-brand-accessible"
              >
                Node
              </motion.span>
              <motion.span
                animate={prefersReducedMotion ? undefined : { y: [0, -4, 0] }}
                transition={prefersReducedMotion ? undefined : floatTransition(3.8, 0.8)}
                className="absolute bottom-6 left-4 rounded-full border border-border-subtle bg-bg-elevated px-2.5 py-1 font-mono text-[10px] font-semibold text-text-primary shadow-sm"
              >
                AI
              </motion.span>
              <motion.span
                animate={prefersReducedMotion ? undefined : { y: [0, 5, 0], scale: [1, 1.06, 1] }}
                transition={prefersReducedMotion ? undefined : floatTransition(4.5, 0.2)}
                className="absolute bottom-8 right-9 flex h-7 w-7 items-center justify-center rounded-full bg-brand-primary text-[#111419] shadow-cyan-glow"
              >
                <Code2 className="h-3.5 w-3.5" />
              </motion.span>
            </div>
          </motion.div>
        </Reveal>

        {/* 2. Top-Center Tall (Cols 5-7, Rows 1-2): Senior-Led Delivery Visual Card */}
        <Reveal
          delay={0.05}
          className="md:col-span-1 lg:col-start-5 lg:col-end-8 lg:row-start-1 lg:row-end-3"
        >
          <motion.div
            whileHover={cardHover}
            className="group relative flex h-full min-h-[300px] flex-col justify-between overflow-hidden rounded-3xl border border-border-cyan/40 bg-gradient-to-br from-[#0d1f30] via-[#10384e] to-[#087f8c] p-6 text-white shadow-card-elevated"
          >
            <motion.div
              aria-hidden="true"
              animate={prefersReducedMotion ? undefined : { scale: [1, 1.15, 1], opacity: [0.5, 0.8, 0.5] }}
              transition={prefersReducedMotion ? undefined : floatTransition(6, 0)}
              className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full bg-brand-bright/20 blur-2xl"
            />

            {/* Top tag */}
            <div className="relative z-10 flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1 font-mono text-[11px] font-medium text-brand-soft backdrop-blur-md">
                <Sparkles className="h-3 w-3 text-brand-bright" aria-hidden="true" />
                Zero Outsourcing
              </span>
            </div>

            {/* Floating Studio PR & Code Card Visual */}
            <div className="relative z-10 my-6 flex items-center justify-center">
              <motion.div
                animate={prefersReducedMotion ? undefined : { y: [0, -8, 0] }}
                transition={prefersReducedMotion ? undefined : floatTransition(4.6, 0.3)}
                className="w-full max-w-[210px] rounded-2xl border border-white/15 bg-black/25 p-4 shadow-lg backdrop-blur-md transition-transform duration-500 group-hover:scale-[1.03]"
              >
                <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
                  <span className="font-mono text-[10px] text-brand-soft">PR #142 • Merged</span>
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                  </span>
                </div>
                <div className="mt-3 space-y-2">
                  <div className="h-2 w-4/5 rounded-full bg-white/25" />
                  <div className="h-2 w-3/5 rounded-full bg-brand-primary/50" />
                  <div className="h-2 w-2/3 rounded-full bg-white/15" />
                </div>
                <div className="mt-4 flex items-center gap-2 text-[11px] font-semibold text-white">
                  <CheckCircle2 className="h-3.5 w-3.5 text-brand-bright" aria-hidden="true" />
                  <span>CI &amp; Lighthouse Passed</span>
                </div>
              </motion.div>
            </div>

            {/* Bottom caption */}
            <div className="relative z-10">
              <p className="text-lg font-bold leading-snug text-white">
                Senior-Led Engineering
              </p>
              <p className="mt-1 text-xs text-slate-200/90">
                Direct collaboration with the engineers writing your code.
              </p>
            </div>
          </motion.div>
        </Reveal>

        {/* 3. Top-Right (Cols 8-12, Row 1): "Why Us?" Header + Rotating Stamp */}
        <Reveal
          delay={0.08}
          className="order-first md:col-span-2 lg:order-none lg:col-start-8 lg:col-end-13 lg:row-start-1 lg:row-end-2"
        >
          <div className="flex h-full items-center justify-between gap-6 px-2 py-2 lg:px-4">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-brand-accessible">
                Why WEBZO
              </p>
              <h2
                id="why-us-heading"
                className="mt-2 text-4xl font-extrabold tracking-tight text-text-primary sm:text-5xl"
              >
                Why Us?
              </h2>
              <p className="mt-2 max-w-xs text-sm text-text-secondary">
                Built for speed, clarity, and long-term ownership.
              </p>
            </div>

            {/* Rotating Circular Stamp */}
            <Link
              to="/about"
              aria-label="Learn more about WEBZO"
              className="group relative flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-border-subtle bg-bg-card shadow-sm transition-colors hover:border-border-cyan sm:h-24 sm:w-24"
            >
              <motion.svg
                viewBox="0 0 100 100"
                className="h-full w-full p-1.5 text-text-muted"
                animate={prefersReducedMotion ? undefined : { rotate: 360 }}
                transition={
                  prefersReducedMotion
                    ? undefined
                    : { duration: 18, repeat: Infinity, ease: 'linear' }
                }
                aria-hidden="true"
              >
                <defs>
                  <path
                    id="whyUsCirclePath"
                    d="M 50, 50 m -36, 0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0"
                  />
                </defs>
                <text className="fill-current font-mono text-[8.5px] uppercase tracking-[0.22em]">
                  <textPath href="#whyUsCirclePath">
                    WEBZO STUDIO • CRAFT • SPEED •
                  </textPath>
                </text>
              </motion.svg>
              <span className="absolute flex h-9 w-9 items-center justify-center rounded-full bg-brand-primary/15 text-brand-accessible transition-transform group-hover:scale-110">
                <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
              </span>
            </Link>
          </div>
        </Reveal>

        {/* 4. Bottom-Left (Cols 1-2, Rows 2-3): 2 hrs Reply Time Card */}
        <Reveal
          delay={0.1}
          className="md:col-span-1 lg:col-start-1 lg:col-end-3 lg:row-start-2 lg:row-end-4"
        >
          <motion.div
            whileHover={cardHover}
            className="relative flex h-full min-h-[190px] flex-col justify-between overflow-hidden rounded-3xl border border-border-cyan/40 bg-gradient-to-br from-brand-primary/20 via-bg-card to-bg-secondary p-6 transition-colors duration-300 hover:border-border-cyan hover:shadow-card-elevated"
          >
            <motion.div
              aria-hidden="true"
              animate={prefersReducedMotion ? undefined : { scale: [1, 1.2, 1], opacity: [0.4, 0.75, 0.4] }}
              transition={prefersReducedMotion ? undefined : floatTransition(5, 0.5)}
              className="pointer-events-none absolute -bottom-8 -right-8 h-28 w-28 rounded-full bg-brand-primary/20 blur-2xl"
            />
            <div>
              <p className="text-4xl font-extrabold tracking-tight text-text-primary">
                <CountUp end={2} suffix="h" />
              </p>
              <p className="mt-2 text-xs font-medium leading-relaxed text-text-secondary">
                Max reply time on business days
              </p>
            </div>

            <div className="my-4 space-y-2 rounded-2xl border border-border-subtle bg-bg-card/80 p-3 backdrop-blur-sm">
              <div className="flex items-center gap-2 text-[11px] font-medium text-text-primary">
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-brand-accessible" aria-hidden="true" />
                <span>Direct to engineers</span>
              </div>
              <div className="flex items-center gap-2 text-[11px] font-medium text-text-secondary">
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-brand-accessible" aria-hidden="true" />
                <span>Mon–Sat, 9–6 IST</span>
              </div>
            </div>

            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-border-cyan/50 bg-bg-card/80 px-2.5 py-1 font-mono text-[10px] font-semibold text-brand-accessible">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-brand-primary" aria-hidden="true" />
                IST Hours
              </span>
            </div>
          </motion.div>
        </Reveal>

        {/* 5. Middle-Left Tall (Cols 3-4, Rows 2-3): 4-Icon Pillar Card */}
        <Reveal
          delay={0.12}
          className="md:col-span-1 lg:col-start-3 lg:col-end-5 lg:row-start-2 lg:row-end-4"
        >
          <motion.div
            whileHover={cardHover}
            className="group flex h-full min-h-[240px] flex-col justify-between rounded-3xl border border-border-cyan/40 bg-gradient-to-b from-brand-primary/15 via-bg-card to-bg-card p-5 transition-colors duration-300 hover:border-border-cyan hover:shadow-card-elevated"
          >
            <div className="my-4 grid grid-cols-2 gap-2.5">
              {PILLAR_ICONS.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.label}
                    animate={
                      prefersReducedMotion
                        ? undefined
                        : { y: [0, idx % 2 === 0 ? -3 : 3, 0] }
                    }
                    transition={
                      prefersReducedMotion ? undefined : floatTransition(3.5 + idx * 0.3, idx * 0.2)
                    }
                    className="flex aspect-square items-center justify-center rounded-2xl border border-border-subtle bg-bg-secondary/80 text-brand-accessible transition-colors duration-200 group-hover:border-border-cyan group-hover:bg-brand-primary/10"
                    title={item.label}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </motion.div>
                );
              })}
            </div>

            <div>
              <p className="text-center text-sm font-bold text-text-primary">
                Transparent Delivery
              </p>
            </div>
          </motion.div>
        </Reveal>

        {/* 6. Right-Middle Stat Pill (Cols 8-12, Row 2): 30 Days Guarantee */}
        <Reveal
          delay={0.14}
          className="md:col-span-2 lg:col-start-8 lg:col-end-13 lg:row-start-2 lg:row-end-3"
        >
          <motion.div
            whileHover={cardHover}
            className="relative flex h-full min-h-[145px] items-center justify-between gap-6 overflow-hidden rounded-3xl border border-brand-primary/35 bg-gradient-to-r from-[#087f8c] via-[#09cadb] to-[#132238] px-7 py-6 text-white shadow-card-elevated"
          >
            <motion.div
              aria-hidden="true"
              animate={prefersReducedMotion ? undefined : { x: [0, 12, 0], opacity: [0.35, 0.7, 0.35] }}
              transition={prefersReducedMotion ? undefined : floatTransition(5.5, 0)}
              className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/15 blur-2xl"
            />
            <div className="relative z-10 flex items-baseline gap-4">
              <span className="text-5xl font-extrabold tracking-tight sm:text-6xl">
                <CountUp end={30} />
              </span>
              <div>
                <p className="text-base font-bold text-white sm:text-lg">Days Free Support</p>
                <p className="text-xs text-white/85">
                  Post-launch bug fixes included on every build
                </p>
              </div>
            </div>
            <motion.div
              animate={prefersReducedMotion ? undefined : { y: [0, -4, 0] }}
              transition={prefersReducedMotion ? undefined : floatTransition(4, 0.2)}
              className="relative z-10 hidden shrink-0 sm:block"
            >
              <ShieldCheck className="h-10 w-10 text-white/85" aria-hidden="true" />
            </motion.div>
          </motion.div>
        </Reveal>

        {/* 7. Bottom-Right Wide Card (Cols 5-12, Row 3): Architecture Lead Card */}
        <Reveal
          delay={0.16}
          className="md:col-span-2 lg:col-start-5 lg:col-end-13 lg:row-start-3 lg:row-end-4"
        >
          <motion.div
            whileHover={cardHover}
            className="group relative flex h-full flex-col justify-between gap-6 overflow-hidden rounded-3xl border border-border-subtle bg-bg-card p-6 transition-colors duration-300 hover:border-border-cyan hover:shadow-card-elevated sm:flex-row sm:items-center sm:p-7"
          >
            <div className="max-w-sm">
              <p className="font-mono text-xs font-medium text-brand-accessible">
                Engineering Without Bloat
              </p>
              <h3 className="mt-2 text-2xl font-extrabold tracking-tight text-text-primary sm:text-3xl">
                Our Architecture Leads the Way
              </h3>
              <Link
                to="/process"
                className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-brand-accessible transition-colors hover:text-brand-bright"
              >
                <span>See our 4-stage process</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>

            {/* Floating Mini Dashboard / Phone Mockup */}
            <div className="relative shrink-0 self-end sm:self-center">
              <motion.div
                animate={prefersReducedMotion ? undefined : { y: [0, -7, 0] }}
                transition={prefersReducedMotion ? undefined : floatTransition(4.4, 0.4)}
                className="w-56 rounded-2xl border border-border-cyan/50 bg-[#0d1624] p-4 text-white shadow-card-elevated transition-transform duration-300 group-hover:scale-[1.03]"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-white">Weekly Staging</span>
                  <span className="rounded-full bg-brand-primary/20 px-2 py-0.5 font-mono text-[10px] font-semibold text-brand-soft">
                    Live
                  </span>
                </div>
                <div className="mt-3 grid grid-cols-2 gap-2">
                  <div className="rounded-xl border border-white/10 bg-white/5 p-2.5">
                    <p className="font-mono text-[10px] text-slate-300">Lighthouse</p>
                    <p className="mt-0.5 text-base font-extrabold text-brand-bright">95+</p>
                  </div>
                  <div className="rounded-xl border border-white/10 bg-white/5 p-2.5">
                    <p className="font-mono text-[10px] text-slate-300">Handover</p>
                    <p className="mt-0.5 text-base font-extrabold text-white">100%</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </Reveal>
      </div>
    </Section>
  );
}
