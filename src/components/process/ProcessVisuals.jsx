import { motion, useReducedMotion } from 'framer-motion';

/**
 * Subtle layered misty mountain & lake horizon backdrop for the Process hero.
 */
export function MistyLakeBackdrop() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 bottom-0 h-44 overflow-hidden sm:h-56"
    >
      {/* Soft cyan-sky mist gradient */}
      <div
        className="absolute inset-0 opacity-60 dark:opacity-30"
        style={{
          background:
            'linear-gradient(to bottom, transparent 0%, rgba(9, 202, 219, 0.08) 55%, rgba(8, 127, 140, 0.14) 100%)',
        }}
      />

      {/* Distant misty ridges */}
      <svg
        viewBox="0 0 1440 220"
        preserveAspectRatio="none"
        className="absolute bottom-0 h-full w-full"
      >
        <defs>
          <linearGradient id="mist-ridge-back" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#087f8c" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#09cadb" stopOpacity="0.03" />
          </linearGradient>
          <linearGradient id="mist-ridge-front" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#077480" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#09cadb" stopOpacity="0.05" />
          </linearGradient>
        </defs>

        <path
          d="M0,130 C240,80 420,145 720,108 C1020,72 1220,135 1440,95 L1440,220 L0,220 Z"
          fill="url(#mist-ridge-back)"
        />
        <path
          d="M0,160 C280,125 540,175 840,145 C1100,120 1290,165 1440,140 L1440,220 L0,220 Z"
          fill="url(#mist-ridge-front)"
        />
        {/* Subtle water horizon shimmer lines */}
        <line x1="80" y1="186" x2="360" y2="186" stroke="#09cadb" strokeOpacity="0.18" strokeWidth="1.2" />
        <line x1="520" y1="196" x2="940" y2="196" stroke="#09cadb" strokeOpacity="0.14" strokeWidth="1.2" />
        <line x1="1060" y1="188" x2="1340" y2="188" stroke="#09cadb" strokeOpacity="0.16" strokeWidth="1.2" />
      </svg>

      {/* Drifting mist layer */}
      <motion.div
        animate={prefersReducedMotion ? undefined : { x: ['-3%', '3%', '-3%'] }}
        transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-bg-main via-bg-main/40 to-transparent"
      />
    </div>
  );
}

/**
 * Animated circular orbit graphic inspired by the Webzo mark.
 */
export function ProcessOrbitGraphic() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="relative flex h-64 w-64 items-center justify-center sm:h-72 sm:w-72">
      {/* Ambient cyan halo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 rounded-full opacity-35 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(9, 202, 219, 0.45) 0%, rgba(9, 202, 219, 0) 70%)',
        }}
      />

      {/* Outer slow-rotating dashed orbit */}
      <motion.div
        animate={prefersReducedMotion ? undefined : { rotate: 360 }}
        transition={{ duration: 34, repeat: Infinity, ease: 'linear' }}
        className="absolute inset-2 rounded-full border border-dashed border-brand-primary/35"
      >
        {/* Orbiting dark/cyan satellite */}
        <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-gradient-to-br from-brand-bright to-brand-dark shadow-[0_0_12px_rgba(9,202,219,0.65)]" />
      </motion.div>

      {/* Main Webzo cyan ring */}
      <motion.div
        animate={prefersReducedMotion ? undefined : { rotate: -360 }}
        transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
        className="relative flex h-44 w-44 items-center justify-center rounded-full border-2 border-brand-primary/80 bg-bg-card/30 shadow-[0_0_32px_-6px_rgba(9,202,219,0.3)] backdrop-blur-md sm:h-48 sm:w-48"
      >
        {/* Orbiting glass node on ring */}
        <span className="absolute -right-2 top-1/2 h-4 w-4 -translate-y-1/2 rounded-full border border-white/50 bg-gradient-to-br from-brand-bright to-brand-primary shadow-cyan-glow" />

        {/* Inner diagonal orbit ellipse */}
        <div className="h-32 w-32 rounded-full border border-brand-primary/25 sm:h-36 sm:w-36" />
      </motion.div>

      {/* Center Webzo floating core dot */}
      <motion.div
        animate={prefersReducedMotion ? undefined : { y: [0, -6, 0], scale: [1, 1.06, 1] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute flex h-12 w-12 items-center justify-center rounded-2xl border border-border-cyan bg-bg-card/85 shadow-cyan-glow backdrop-blur-xl"
      >
        <span className="h-5 w-5 rounded-full bg-gradient-to-br from-brand-bright to-brand-dark shadow-[0_0_14px_rgba(9,202,219,0.7)]" />
      </motion.div>

      {/* Floating stage pill badges around orbit */}
      <motion.span
        animate={prefersReducedMotion ? undefined : { y: [0, -5, 0] }}
        transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute left-0 top-10 rounded-full border border-border-cyan/60 bg-bg-card/85 px-2.5 py-1 font-mono text-[10px] font-semibold text-brand-accessible shadow-sm backdrop-blur-md"
      >
        01 Scope
      </motion.span>
      <motion.span
        animate={prefersReducedMotion ? undefined : { y: [0, 5, 0] }}
        transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
        className="absolute bottom-8 right-0 rounded-full border border-border-cyan/60 bg-bg-card/85 px-2.5 py-1 font-mono text-[10px] font-semibold text-brand-accessible shadow-sm backdrop-blur-md"
      >
        04 Launch
      </motion.span>
    </div>
  );
}

/**
 * Layered 3D-styled SVG illustrations for each of the 4 process stages.
 */
export function Stage3DIllustration({ step }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="relative flex h-32 w-32 shrink-0 items-center justify-center sm:h-36 sm:w-36">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-2 rounded-full opacity-30 blur-2xl"
        style={{
          background:
            'radial-gradient(circle, rgba(9, 202, 219, 0.4) 0%, rgba(9, 202, 219, 0) 70%)',
        }}
      />

      <motion.div
        animate={prefersReducedMotion ? undefined : { y: [0, -5, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        className="relative z-10 h-full w-full"
      >
        {step === '01' && (
          <svg viewBox="0 0 160 160" className="h-full w-full drop-shadow-[0_6px_12px_rgba(8,127,140,0.16)]" aria-hidden="true">
            <defs>
              <linearGradient id="p1-bg" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#0f2537" />
                <stop offset="100%" stopColor="#087f8c" />
              </linearGradient>
              <linearGradient id="p1-accent" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#75f0f5" />
                <stop offset="100%" stopColor="#09cadb" />
              </linearGradient>
            </defs>
            <ellipse cx="80" cy="136" rx="44" ry="8" fill="#09cadb" fillOpacity="0.16" />
            <rect x="30" y="28" width="100" height="92" rx="18" fill="url(#p1-bg)" stroke="#32e5f2" strokeWidth="1.5" strokeOpacity="0.6" />
            <circle cx="80" cy="74" r="24" fill="none" stroke="url(#p1-accent)" strokeWidth="2.5" strokeDasharray="6 4" />
            <circle cx="80" cy="74" r="9" fill="url(#p1-accent)" />
            <circle cx="112" cy="48" r="5" fill="#75f0f5" />
          </svg>
        )}

        {step === '02' && (
          <svg viewBox="0 0 160 160" className="h-full w-full drop-shadow-[0_6px_12px_rgba(8,127,140,0.16)]" aria-hidden="true">
            <defs>
              <linearGradient id="p2-bg" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#0f2537" />
                <stop offset="100%" stopColor="#087f8c" />
              </linearGradient>
              <linearGradient id="p2-accent" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#75f0f5" />
                <stop offset="100%" stopColor="#09cadb" />
              </linearGradient>
            </defs>
            <ellipse cx="80" cy="136" rx="44" ry="8" fill="#09cadb" fillOpacity="0.16" />
            <rect x="28" y="34" width="84" height="72" rx="14" fill="url(#p2-bg)" stroke="#32e5f2" strokeWidth="1.5" strokeOpacity="0.5" />
            <rect x="48" y="48" width="84" height="72" rx="14" fill="#15324a" stroke="#75f0f5" strokeWidth="1.5" strokeOpacity="0.7" />
            <rect x="60" y="62" width="32" height="18" rx="5" fill="url(#p2-accent)" />
            <rect x="60" y="88" width="56" height="8" rx="4" fill="#32e5f2" fillOpacity="0.45" />
            <rect x="60" y="102" width="40" height="6" rx="3" fill="#32e5f2" fillOpacity="0.3" />
          </svg>
        )}

        {step === '03' && (
          <svg viewBox="0 0 160 160" className="h-full w-full drop-shadow-[0_6px_12px_rgba(8,127,140,0.16)]" aria-hidden="true">
            <defs>
              <linearGradient id="p3-bg" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#0f2537" />
                <stop offset="100%" stopColor="#087f8c" />
              </linearGradient>
              <linearGradient id="p3-accent" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#75f0f5" />
                <stop offset="100%" stopColor="#09cadb" />
              </linearGradient>
            </defs>
            <ellipse cx="80" cy="136" rx="44" ry="8" fill="#09cadb" fillOpacity="0.16" />
            <rect x="26" y="30" width="108" height="88" rx="16" fill="url(#p3-bg)" stroke="#32e5f2" strokeWidth="1.5" strokeOpacity="0.6" />
            <path d="M58 64 L44 74 L58 84" fill="none" stroke="url(#p3-accent)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M102 64 L116 74 L102 84" fill="none" stroke="url(#p3-accent)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
            <line x1="86" y1="58" x2="74" y2="90" stroke="#75f0f5" strokeWidth="4" strokeLinecap="round" />
          </svg>
        )}

        {step === '04' && (
          <svg viewBox="0 0 160 160" className="h-full w-full drop-shadow-[0_6px_12px_rgba(8,127,140,0.16)]" aria-hidden="true">
            <defs>
              <linearGradient id="p4-bg" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#0f2537" />
                <stop offset="100%" stopColor="#087f8c" />
              </linearGradient>
              <linearGradient id="p4-accent" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#75f0f5" />
                <stop offset="100%" stopColor="#09cadb" />
              </linearGradient>
            </defs>
            <ellipse cx="80" cy="136" rx="46" ry="8" fill="#09cadb" fillOpacity="0.18" />
            <rect x="34" y="88" width="92" height="28" rx="9" fill="url(#p4-bg)" stroke="#32e5f2" strokeWidth="1.4" strokeOpacity="0.6" />
            <circle cx="52" cy="102" r="4" fill="#22c55e" />
            <rect x="66" y="99" width="44" height="6" rx="3" fill="#32e5f2" fillOpacity="0.4" />
            <path
              d="M54 78 C42 78 36 66 44 56 C46 42 62 34 76 38 C86 30 104 34 110 48 C122 50 126 66 116 76 C112 78 106 78 102 78 Z"
              fill="url(#p4-accent)"
            />
            <path d="M80 68 L80 48 M72 56 L80 48 L88 56" fill="none" stroke="#0b1014" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
      </motion.div>
    </div>
  );
}
