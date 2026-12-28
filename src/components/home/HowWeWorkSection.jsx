import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  useVelocity,
} from 'framer-motion';
import { Check, Clock, Gauge, Layers, TrendingUp } from 'lucide-react';
import { Section } from '../ui/Section';
import { SectionHeading } from '../ui/SectionHeading';

const TABS = [
  {
    id: 'speed',
    label: 'Speed',
    step: '01',
    visualTag: 'Core Web Vitals',
    icon: Gauge,
    heading: 'Fast by default, from first byte to interaction',
    description:
      'We keep bundles lean, optimize critical rendering paths, and ship clean architecture so pages respond immediately.',
    bullets: [
      'Code-split routes and lazy-loaded heavy sections',
      'Lean dependencies with zero bloated UI frameworks',
      'Core Web Vitals verified before every release',
    ],
    visual: 'gauge',
  },
  {
    id: 'scale',
    label: 'Built to Scale',
    step: '02',
    visualTag: 'System Architecture',
    icon: TrendingUp,
    heading: 'Structured codebases that grow with your roadmap',
    description:
      'Modular components, typed APIs, and automated CI checks mean new features never break existing workflows.',
    bullets: [
      'Clear separation between data, UI, and business logic',
      'Stateless services and caching ready for traffic spikes',
      'Clean repositories with handover documentation',
    ],
    visual: 'bars',
  },
  {
    id: 'weekly',
    label: 'Weekly Progress',
    step: '03',
    visualTag: 'Sprint Cadence',
    icon: Layers,
    heading: 'Visible momentum every single week',
    description:
      'No disappearing for months. You get weekly staging links, concise sprint notes, and direct access to the builders.',
    bullets: [
      'Weekly staging deployments you can test live',
      'Async updates and clear milestone tracking',
      'Early course-corrections without surprise costs',
    ],
    visual: 'sprint',
  },
  {
    id: 'support',
    label: 'Support',
    step: '04',
    visualTag: 'SLA & Care',
    icon: Clock,
    heading: 'Responsive communication and post-launch care',
    description:
      'We reply within 2 business hours during working days and stand behind every launch with 30 days of free bug fixes.',
    bullets: [
      'Replies within 2 business hours (Mon–Sat, 9 AM–6 PM IST)',
      '30 days of free bug fixes included after launch',
      'Smooth handover or ongoing retainer options',
    ],
    visual: 'clock',
  },
];

const VISUAL_ICONS = { gauge: Gauge, bars: TrendingUp, sprint: Layers, clock: Clock };

function VisualFrame({ tag, type, children }) {
  const Icon = VISUAL_ICONS[type] || Gauge;
  return (
    <div className="min-w-0 rounded-2xl bg-gradient-to-br from-brand-primary/70 via-border-subtle to-brand-primary/10 p-px shadow-[0_24px_60px_-16px_rgba(0,0,0,0.35)]">
      <div className="relative overflow-hidden rounded-[15px] bg-bg-card p-3 sm:p-4">
        {/* glow + dot grid */}
        <div
          className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-brand-primary/25 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-0 opacity-40 [background-image:radial-gradient(var(--border-subtle)_1px,transparent_1px)] [background-size:14px_14px]"
          aria-hidden="true"
        />
        <div className="relative">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex min-w-0 items-center gap-2 text-xs font-semibold text-text-primary">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-brand-primary/15 text-brand-accessible">
                <Icon className="h-4 w-4" aria-hidden="true" />
              </span>
              {tag}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-primary/30 bg-brand-primary/10 px-2 py-0.5 text-[11px] font-semibold text-brand-accessible">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-brand-primary" />
              Live
            </span>
          </div>
          {children}
        </div>
      </div>
    </div>
  );
}

function TabVisual({ type, tag, reducedMotion }) {
  if (type === 'gauge') {
    const metrics = [
      { k: 'FCP', v: '< 0.8s', w: 92 },
      { k: 'LCP', v: '< 1.2s', w: 88 },
      { k: 'CLS', v: '0.00', w: 100 },
    ];
    return (
      <VisualFrame tag={tag} type={type}>
        <div className="flex flex-col items-center">
          <div className="relative">
            <svg viewBox="0 0 160 100" className="h-auto w-full max-w-52" aria-hidden="true">
              <defs>
                <linearGradient id="howWeWorkGauge" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="var(--brand-dark)" />
                  <stop offset="100%" stopColor="var(--brand-primary)" />
                </linearGradient>
              </defs>
              <path
                d="M 8 85 A 72 72 0 0 1 152 85"
                fill="none"
                stroke="var(--border-subtle)"
                strokeWidth="2"
                strokeDasharray="1.5 5"
                strokeLinecap="round"
              />
              <path
                d="M 22 85 A 58 58 0 0 1 138 85"
                fill="none"
                stroke="var(--border-subtle)"
                strokeWidth="11"
                strokeLinecap="round"
              />
              <motion.path
                d="M 22 85 A 58 58 0 0 1 138 85"
                fill="none"
                stroke="url(#howWeWorkGauge)"
                strokeWidth="11"
                strokeLinecap="round"
                style={{ filter: 'drop-shadow(0 0 5px var(--brand-primary))' }}
                initial={{ pathLength: reducedMotion ? 0.95 : 0.1 }}
                animate={{ pathLength: 0.95 }}
                transition={{ duration: reducedMotion ? 0 : 0.9, ease: 'easeOut' }}
              />
            </svg>
            <div className="absolute inset-x-0 bottom-0 text-center">
              <p className="text-4xl font-extrabold leading-none tracking-tight text-text-primary">
                95<span className="text-brand-primary">+</span>
              </p>
              <p className="mt-1 text-[11px] font-medium text-text-muted">Lighthouse score</p>
            </div>
          </div>

          <div className="mt-4 grid w-full grid-cols-3 gap-2">
            {metrics.map((m, i) => (
              <div
                key={m.k}
                className="rounded-xl border border-border-subtle bg-bg-secondary/70 px-2.5 py-2"
              >
                <p className="text-[10px] font-semibold text-text-muted">{m.k}</p>
                <p className="mt-0.5 font-mono text-xs font-bold text-text-primary">{m.v}</p>
                <div className="mt-1.5 h-1 overflow-hidden rounded-full bg-border-subtle">
                  <motion.div
                    className="h-full rounded-full bg-brand-primary"
                    initial={{ width: reducedMotion ? `${m.w}%` : 0 }}
                    animate={{ width: `${m.w}%` }}
                    transition={{ duration: reducedMotion ? 0 : 0.6, delay: reducedMotion ? 0 : 0.15 + i * 0.1 }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </VisualFrame>
    );
  }

  if (type === 'bars') {
    const bars = [
      { h: 38, label: 'API', v: '1×' },
      { h: 56, label: 'UI', v: '2×' },
      { h: 76, label: 'CI', v: '3×' },
      { h: 96, label: 'Scale', v: '5×' },
    ];
    return (
      <VisualFrame tag={tag} type={type}>
        <div className="relative">
          <div className="pointer-events-none absolute inset-x-0 top-0 h-28" aria-hidden="true">
            {[0, 33, 66, 100].map((p) => (
              <div
                key={p}
                className="absolute inset-x-0 border-t border-dashed border-border-subtle"
                style={{ top: `${p}%` }}
              />
            ))}
          </div>
          <div className="relative flex h-28 items-end justify-between gap-3 px-1">
            {bars.map((bar, i) => (
              <div key={bar.label} className="flex h-full flex-1 flex-col items-center justify-end">
                <span className="mb-1 font-mono text-[10px] font-bold text-brand-accessible">{bar.v}</span>
                <motion.div
                  initial={{ height: reducedMotion ? `${bar.h}%` : '8%' }}
                  animate={{ height: `${bar.h}%` }}
                  transition={{ duration: reducedMotion ? 0 : 0.6, delay: reducedMotion ? 0 : i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                  className="w-full max-w-[34px] rounded-t-lg bg-gradient-to-t from-brand-dark/70 to-brand-primary shadow-[0_0_14px_-2px_var(--brand-primary)]"
                />
              </div>
            ))}
          </div>
          <div className="mt-1.5 flex justify-between gap-3 px-1">
            {bars.map((bar) => (
              <span key={bar.label} className="flex-1 text-center text-[11px] font-medium text-text-muted">
                {bar.label}
              </span>
            ))}
          </div>
        </div>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-border-subtle bg-bg-secondary/70 px-3 py-2">
          <span className="text-[11px] font-medium text-text-muted">Modular throughput</span>
          <span className="rounded-full bg-brand-primary/15 px-2 py-0.5 font-mono text-[11px] font-bold text-brand-accessible">
            zero bottlenecks
          </span>
        </div>
      </VisualFrame>
    );
  }

  if (type === 'sprint') {
    const items = [
      { label: 'Auth & Roles', state: 'Done', p: 100, dot: 'bg-emerald-500', ring: 'ring-emerald-500/25' },
      { label: 'Billing API', state: 'In review', p: 70, dot: 'bg-amber-500', ring: 'ring-amber-500/25' },
      { label: 'Staging deploy', state: 'Live', p: 100, dot: 'bg-brand-primary', ring: 'ring-brand-primary/25' },
    ];
    return (
      <VisualFrame tag={tag} type={type}>
        <div className="relative space-y-2.5 pl-5">
          <div className="absolute bottom-3 left-[7px] top-3 w-px bg-border-subtle" aria-hidden="true" />
          {items.map((item, i) => (
            <motion.div
              key={item.label}
              initial={reducedMotion ? false : { opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: reducedMotion ? 0 : 0.3, delay: reducedMotion ? 0 : i * 0.1 }}
              className="relative rounded-xl border border-border-subtle bg-bg-secondary/70 px-3 py-2.5"
            >
              <span
                className={`absolute -left-[19px] top-4 h-2.5 w-2.5 rounded-full ring-4 ${item.dot} ${item.ring}`}
                aria-hidden="true"
              />
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-text-primary">{item.label}</span>
                <span className="rounded-full border border-brand-primary/30 bg-brand-primary/10 px-2 py-0.5 text-[11px] font-semibold text-brand-accessible">
                  {item.state}
                </span>
              </div>
              <div className="mt-2 h-1 overflow-hidden rounded-full bg-border-subtle">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-brand-dark to-brand-primary"
                  initial={{ width: reducedMotion ? `${item.p}%` : 0 }}
                  animate={{ width: `${item.p}%` }}
                  transition={{ duration: reducedMotion ? 0 : 0.6, delay: reducedMotion ? 0 : 0.2 + i * 0.1 }}
                />
              </div>
            </motion.div>
          ))}
        </div>
        <p className="mt-3 text-center text-[11px] font-medium text-text-muted">New staging link every week</p>
      </VisualFrame>
    );
  }

  // clock
  return (
    <VisualFrame tag={tag} type={type}>
      <div className="flex flex-col items-center">
        <div className="relative h-28 w-28 rounded-full border border-border-subtle bg-bg-secondary/70 shadow-[inset_0_2px_8px_rgba(0,0,0,0.08),0_0_24px_-6px_var(--brand-primary)]">
          <div className="absolute inset-2" aria-hidden="true">
            {Array.from({ length: 12 }).map((_, i) => (
              <span
                key={i}
                className="absolute left-1/2 top-0 h-full w-px"
                style={{ transform: `translateX(-50%) rotate(${i * 30}deg)` }}
              >
                <span
                  className={`mx-auto block ${
                    i % 3 === 0 ? 'h-2 w-0.5 bg-brand-accessible' : 'h-1.5 w-px bg-text-muted/50'
                  }`}
                />
              </span>
            ))}
          </div>
          <motion.div
            className="absolute inset-0"
            animate={reducedMotion ? undefined : { rotate: 360 }}
            transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
            aria-hidden="true"
          >
            <span className="absolute left-1/2 top-[16%] h-[34%] w-0.5 -translate-x-1/2 rounded-full bg-brand-primary shadow-[0_0_6px_var(--brand-primary)]" />
          </motion.div>
          <span className="absolute left-1/2 top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-bg-card bg-brand-primary" />
        </div>

        <p className="mt-3 text-3xl font-extrabold leading-none tracking-tight text-text-primary">
          &le; 2 hrs
        </p>
        <p className="mt-1 text-[11px] font-medium text-text-muted">Business-hours reply</p>
        <span className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-brand-primary/30 bg-brand-primary/10 px-3 py-1 text-[11px] font-semibold text-brand-accessible">
          <Check className="h-3 w-3" aria-hidden="true" />
          30 days free post-launch fixes
        </span>
      </div>
    </VisualFrame>
  );
}

const CARD_W = 288;
const CARD_H = 330;
const clamp = (v, min, max) => Math.min(Math.max(v, min), max);

// true on mouse/trackpad devices, false on phones/tablets
function useHoverCapable() {
  const [capable, setCapable] = useState(true);
  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const update = () => setCapable(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);
  return capable;
}

function Row({ tab, index, isActive, hoverCapable, reduced, onEnter, onFocusRow, onToggle }) {
  return (
    <li className="border-b border-border-subtle last:border-b-0">
      <button
        type="button"
        aria-expanded={hoverCapable ? undefined : isActive}
        onMouseEnter={hoverCapable ? () => onEnter(index) : undefined}
        onFocus={hoverCapable ? (e) => onFocusRow(index, e.currentTarget) : undefined}
        onClick={hoverCapable ? undefined : () => onToggle(index)}
        className="grid w-full grid-cols-[2rem_minmax(0,1fr)] items-start gap-x-3 py-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accessible sm:grid-cols-[3rem_minmax(0,1fr)_minmax(8rem,0.9fr)] sm:items-center sm:gap-x-4 sm:py-6 lg:py-7"
      >
        <span className="font-mono text-xs text-text-muted">{tab.step}</span>

        {/* Label with a left-to-right colour fill on hover */}
        <span className="relative block min-w-0 text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl md:text-4xl xl:text-5xl">
          <span className="block text-text-primary">{tab.label}</span>
          <motion.span
            aria-hidden="true"
            className="absolute inset-0 block text-brand-primary"
            initial={false}
            animate={{
              clipPath: isActive
                ? 'inset(-0.3em 0% -0.4em 0)'
                : 'inset(-0.3em 100% -0.4em 0)',
            }}
            transition={{ duration: reduced ? 0 : 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            {tab.label}
          </motion.span>
        </span>

        <span className="col-start-2 mt-1 text-xs leading-relaxed text-text-secondary sm:col-auto sm:mt-0 sm:text-right lg:text-sm">
          {tab.heading}
        </span>
      </button>

      {/* Phones: tap a row to open its details inline */}
      <AnimatePresence initial={false}>
        {!hoverCapable && isActive && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: reduced ? 0 : 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="min-w-0 space-y-5 pb-6 pl-10 sm:pl-12">
              <p className="text-sm leading-relaxed text-text-secondary">{tab.description}</p>
              <ul className="space-y-2.5">
                {tab.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-3 text-sm text-text-primary">
                    <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-primary/15 text-brand-accessible">
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
              <TabVisual type={tab.visual} tag={tab.visualTag} reducedMotion={reduced} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  );
}

export function HowWeWorkSection() {
  const reduced = useReducedMotion();
  const hoverCapable = useHoverCapable();
  const [active, setActive] = useState(null);
  const listRef = useRef(null);

  // Floating card: follows the cursor with a spring and leans with its speed
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 180, damping: 28, mass: 0.65 });
  const sy = useSpring(my, { stiffness: 180, damping: 28, mass: 0.65 });
  const lean = useSpring(
    useTransform(useVelocity(sx), [-1200, 1200], [-8, 8], { clamp: true }),
    { stiffness: 180, damping: 24, mass: 0.7 }
  );

  const place = (clientX, clientY) => {
    const rect = listRef.current?.getBoundingClientRect();
    if (!rect) return;
    mx.set(clamp(clientX - rect.left + 24, 0, Math.max(0, rect.width - CARD_W)));
    my.set(clamp(clientY - rect.top - CARD_H / 2, 0, Math.max(0, rect.height - CARD_H)));
  };

  const handleMove = (e) => {
    if (hoverCapable) place(e.clientX, e.clientY);
  };

  // Keyboard focus: park the card beside the focused row
  const handleFocusRow = (index, el) => {
    const rect = el.getBoundingClientRect();
    place(rect.left + rect.width * 0.55, rect.top + rect.height / 2);
    setActive(index);
  };

  const handleToggle = (index) => setActive((prev) => (prev === index ? null : index));

  return (
    <Section id="how-we-work" ariaLabelledBy="how-we-work-heading">
      <SectionHeading
        id="how-we-work-heading"
        eyebrow="Engineering Standards"
        title="How We Work"
        description="Predictable delivery, clean architecture, and direct communication from day one."
      />

      <p className="mb-4 font-mono text-xs text-text-muted">
        {hoverCapable ? 'Hover a row to preview it' : 'Tap a row to open it'}
      </p>

      <div
        ref={listRef}
        onMouseMove={handleMove}
        onMouseLeave={() => hoverCapable && setActive(null)}
        onBlur={(e) => {
          if (hoverCapable && !e.currentTarget.contains(e.relatedTarget)) setActive(null);
        }}
        className="relative min-w-0 rounded-3xl border border-border-subtle bg-bg-card px-4 shadow-card sm:px-6 lg:px-10"
      >
        <ul>
          {TABS.map((tab, index) => (
            <Row
              key={tab.id}
              tab={tab}
              index={index}
              isActive={active === index}
              hoverCapable={hoverCapable}
              reduced={reduced}
              onEnter={setActive}
              onFocusRow={handleFocusRow}
              onToggle={handleToggle}
            />
          ))}
        </ul>

        {/* Desktop: live preview card that tracks the cursor */}
        {hoverCapable && (
          <AnimatePresence>
            {active !== null && (
              <motion.div
                key="preview"
                aria-hidden="true"
                style={{
                  x: reduced ? mx : sx,
                  y: reduced ? my : sy,
                  rotate: reduced ? 0 : lean,
                  width: CARD_W,
                }}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{
                  opacity: { duration: reduced ? 0 : 0.24, ease: [0.22, 1, 0.36, 1] },
                  scale: reduced
                    ? { duration: 0 }
                    : { type: 'spring', stiffness: 260, damping: 25, mass: 0.75 },
                }}
                className="pointer-events-none absolute left-0 top-0 z-20"
              >
                <TabVisual
                  key={TABS[active].id}
                  type={TABS[active].visual}
                  tag={TABS[active].visualTag}
                  reducedMotion={reduced}
                />
              </motion.div>
            )}
          </AnimatePresence>
        )}
      </div>
    </Section>
  );
}