import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'framer-motion';
import { ArrowRight, Code2, Compass, Layers, Rocket } from 'lucide-react';
import { processSteps } from '../../data/process';
import { Section } from '../ui/Section';

const STEP_ICONS = [Compass, Layers, Code2, Rocket];

// 1881x721 coordinate space:
// Start (75, 15) -> Step 1 Compass (250, 135) -> Step 2 Layers (685, 410)
// -> Step 3 Code (1160, 322) -> Step 4 Rocket (1610, 618) -> End (1815, 678)
const WAVE_PATH =
  'M 75 15 C 130 55, 190 105, 250 135 C 390 205, 545 410, 685 410 C 845 410, 1000 322, 1160 322 C 1330 322, 1460 574, 1610 618 C 1680 639, 1755 662, 1815 678';

// Exact percentage coordinates locked to viewBox="0 0 1881 721"
const DESKTOP_NODES = [
  {
    iconPos: 'left-[13.29%] top-[18.72%]',
    textPos: 'left-[2%] top-[46%] w-[21%]',
    watermarkPos: '-top-3 right-0',
  },
  {
    iconPos: 'left-[36.42%] top-[56.87%]',
    textPos: 'left-[28.5%] top-[26%] w-[23%]',
    watermarkPos: '-top-3 right-0',
  },
  {
    iconPos: 'left-[61.67%] top-[44.66%]',
    textPos: 'left-[49%] top-[59%] w-[23%]',
    watermarkPos: '-top-3 right-0',
  },
  {
    iconPos: 'left-[85.59%] top-[85.71%]',
    textPos: 'left-[76.5%] top-[50%] w-[23%]',
    watermarkPos: '-top-3 right-0',
  },
];

export function ProcessStepsSection() {
  const waveRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const [hoveredIdx, setHoveredIdx] = useState(null);
  const [expandedMobileIdx, setExpandedMobileIdx] = useState(null);

  const { scrollYProgress } = useScroll({
    target: waveRef,
    offset: ['start 85%', 'center 45%'],
  });

  const smoothPath = useSpring(scrollYProgress, {
    stiffness: 95,
    damping: 22,
    mass: 0.45,
    restDelta: 0.001,
  });

  return (
    <Section
      id="process-steps"
      variant="secondary"
      ariaLabelledBy="process-steps-heading"
      className="relative overflow-x-clip"
    >
      {/* Centered Header + Pill CTA */}
      <div className="mx-auto mb-12 max-w-2xl text-center lg:mb-10">
        <span className="mb-4 inline-flex items-center rounded-full border border-border-cyan/70 bg-bg-card/80 px-4 py-1 text-xs font-medium text-brand-accessible backdrop-blur-sm">
          How It Works
        </span>

        <h2
          id="process-steps-heading"
          className="text-display-md font-bold tracking-tight text-text-primary sm:text-4xl"
        >
          Four Steps, No Surprises
        </h2>

        <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-text-secondary sm:text-base">
          A transparent, milestone-driven process from initial architecture to production launch.
        </p>
      </div>

      {/* Desktop: Flowing Wavy Curved Timeline locked to 1881x721 aspect (lg+) */}
      <div
        ref={waveRef}
        className="relative mx-auto hidden aspect-[1881/721] w-full max-w-6xl lg:block"
      >
        {/* Curved SVG Wave */}
        <svg
          viewBox="0 0 1881 721"
          className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="process-wave-grad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#087f8c" />
              <stop offset="50%" stopColor="#09cadb" />
              <stop offset="88%" stopColor="#32e5f2" stopOpacity="1" />
              <stop offset="100%" stopColor="#32e5f2" stopOpacity="0.12" />
            </linearGradient>
          </defs>

          {/* Muted base track */}
          <path
            d={WAVE_PATH}
            fill="none"
            stroke="var(--border-subtle)"
            strokeWidth="3.5"
            strokeLinecap="round"
          />

          {/* Scroll-driven glowing cyan curve */}
          <motion.path
            d={WAVE_PATH}
            fill="none"
            stroke="url(#process-wave-grad)"
            strokeWidth="4"
            strokeLinecap="round"
            style={{
              pathLength: prefersReducedMotion ? 1 : smoothPath,
              filter: 'drop-shadow(0 0 10px rgba(9, 202, 219, 0.45))',
            }}
          />
        </svg>

        {/* 4 Nodes & Text Blocks positioned on the exact 1881x721 coordinates */}
        {processSteps.map((item, idx) => {
          const Icon = STEP_ICONS[idx % STEP_ICONS.length];
          const node = DESKTOP_NODES[idx];
          const isHovered = hoveredIdx === idx;
          const isEven = idx % 2 === 1;

          const initialMotion = prefersReducedMotion
            ? false
            : isEven
            ? { opacity: 0, y: -24 }
            : { opacity: 0, x: -28 };

          return (
            <div
              key={item.step}
              onMouseEnter={() => setHoveredIdx(idx)}
              onMouseLeave={() => setHoveredIdx(null)}
              className="group"
            >
              {/* Floating Icon Card anchored dead-center on the curve */}
              <div
                className={`absolute z-20 -translate-x-1/2 -translate-y-1/2 ${node.iconPos}`}
              >
                <motion.div
                  initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.85 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: prefersReducedMotion ? 0 : 0.45,
                    delay: prefersReducedMotion ? 0 : idx * 0.1,
                  }}
                >
                  <div
                    className={`flex h-14 w-14 items-center justify-center rounded-2xl border bg-bg-card transition-all duration-300 ${
                      isHovered
                        ? 'scale-110 border-brand-primary text-brand-primary shadow-cyan-glow'
                        : 'border-border-cyan/60 text-brand-accessible shadow-card-elevated'
                    }`}
                  >
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                </motion.div>
              </div>

              {/* Step Text Block */}
              <motion.div
                initial={initialMotion}
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.5,
                  delay: prefersReducedMotion ? 0 : idx * 0.12,
                  ease: [0.22, 1, 0.36, 1],
                }}
                tabIndex={0}
                onFocus={() => setHoveredIdx(idx)}
                onBlur={() => setHoveredIdx(null)}
                className={`absolute cursor-pointer rounded-2xl p-3 transition-colors duration-300 focus:outline-none ${
                  node.textPos
                } ${isHovered ? 'z-30' : 'z-10'}`}
              >
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute select-none font-sans text-[80px] font-black leading-none tracking-tighter transition-all duration-300 ${
                    node.watermarkPos
                  } ${
                    isHovered
                      ? 'text-brand-primary opacity-25'
                      : 'text-text-primary opacity-[0.07]'
                  }`}
                >
                  {idx + 1}
                </span>

                <div className="relative z-10">
                  <p className="mb-1 font-mono text-[11px] font-medium uppercase tracking-wider text-brand-accessible">
                    {item.duration}
                  </p>
                  <h3
                    className={`text-xl font-bold leading-snug tracking-tight transition-colors duration-200 xl:text-2xl ${
                      isHovered ? 'text-brand-accessible' : 'text-text-primary'
                    }`}
                  >
                    {item.title}
                  </h3>

                  <AnimatePresence initial={false}>
                    {isHovered && (
                      <motion.div
                        key="step-details"
                        initial={
                          prefersReducedMotion
                            ? { opacity: 1 }
                            : { opacity: 0, y: isEven ? 8 : -8, scale: 0.97 }
                        }
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={
                          prefersReducedMotion
                            ? { opacity: 0 }
                            : { opacity: 0, y: isEven ? 8 : -8, scale: 0.97 }
                        }
                        transition={{
                          duration: prefersReducedMotion ? 0 : 0.24,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className={`absolute left-0 right-0 z-30 ${
                          isEven ? 'bottom-full mb-2' : 'top-full mt-2'
                        }`}
                      >
                        <div className="rounded-xl border border-border-cyan/60 bg-bg-card/95 p-3 shadow-card-elevated backdrop-blur-md">
                          <p className="text-xs leading-relaxed text-text-secondary">
                            {item.description}
                          </p>
                          <p className="mt-2 border-t border-border-subtle pt-2 text-[11px] text-text-muted">
                            <span className="font-semibold text-text-secondary">
                              Deliverable:{' '}
                            </span>
                            {item.deliverable}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            </div>
          );
        })}
      </div>

      {/* Mobile & Tablet: Clean Responsive Step Cards (< lg) */}
      <div className="mx-auto grid max-w-2xl gap-5 lg:hidden">
        {processSteps.map((item, idx) => {
          const Icon = STEP_ICONS[idx % STEP_ICONS.length];
          const isEven = idx % 2 === 1;
          const isExpanded = expandedMobileIdx === idx;
          return (
            <motion.div
              key={item.step}
              initial={
                prefersReducedMotion
                  ? false
                  : isEven
                  ? { opacity: 0, y: -20 }
                  : { opacity: 0, x: -24 }
              }
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.45,
                delay: prefersReducedMotion ? 0 : idx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              onClick={() =>
                setExpandedMobileIdx((prev) => (prev === idx ? null : idx))
              }
              onMouseEnter={() => setExpandedMobileIdx(idx)}
              onMouseLeave={() => setExpandedMobileIdx(null)}
              role="button"
              tabIndex={0}
              aria-expanded={isExpanded}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setExpandedMobileIdx((prev) => (prev === idx ? null : idx));
                }
              }}
              className={`relative cursor-pointer overflow-hidden rounded-2xl border bg-bg-card p-6 shadow-sm transition-colors duration-200 ${
                isExpanded ? 'border-border-cyan shadow-card-elevated' : 'border-border-subtle'
              }`}
            >
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute right-4 top-2 select-none text-7xl font-black leading-none transition-all duration-300 ${
                  isExpanded
                    ? 'text-brand-primary opacity-20'
                    : 'text-text-primary opacity-[0.07]'
                }`}
              >
                {idx + 1}
              </span>

              <div className="relative z-10 flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-border-cyan/60 bg-bg-elevated text-brand-accessible shadow-sm">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>

                <div className="flex-1">
                  <p className="font-mono text-[11px] font-medium uppercase tracking-wider text-brand-accessible">
                    {item.duration}
                  </p>
                  <h3 className="mt-0.5 text-xl font-bold leading-snug text-text-primary">
                    {item.title}
                  </h3>

                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        key="mobile-step-details"
                        initial={
                          prefersReducedMotion
                            ? { opacity: 1 }
                            : { opacity: 0, height: 0, y: -4 }
                        }
                        animate={{ opacity: 1, height: 'auto', y: 0 }}
                        exit={
                          prefersReducedMotion
                            ? { opacity: 0 }
                            : { opacity: 0, height: 0, y: -4 }
                        }
                        transition={{
                          duration: prefersReducedMotion ? 0 : 0.28,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="overflow-hidden"
                      >
                        <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                          {item.description}
                        </p>
                        <p className="mt-2.5 text-xs text-text-muted">
                          <span className="font-semibold text-text-secondary">
                            Deliverable:{' '}
                          </span>
                          {item.deliverable}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* End-of-section CTA after the 4 steps */}
      <div className="mt-10 text-center lg:mt-12">
        <Link
          to="/process"
          className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-brand-primary px-6 py-2.5 text-sm font-semibold text-[#0b1014] shadow-cyan-glow transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-bright"
        >
          <span>See the Full Process</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </Section>
  );
}
