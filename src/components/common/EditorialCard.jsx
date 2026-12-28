import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { CountUp } from '../animations/CountUp';
import { useDeviceCapabilities } from '../../hooks/useDeviceCapabilities';

const NUMBER_STYLES = {
  default: {
    inactive: 'text-text-primary/[0.035] dark:text-white/[0.055]',
    active: 'text-brand-primary/10 dark:text-brand-primary/15',
  },
  aqua: {
    inactive:
      'text-brand-accessible/15 group-hover:text-brand-accessible/25 dark:text-brand-primary/10 dark:group-hover:text-brand-primary/20',
    active: 'text-brand-accessible/25 dark:text-brand-primary/25',
  },
  outline: {
    inactive: 'text-transparent',
    active: 'text-transparent',
  },
  gradient: {
    inactive:
      'bg-gradient-to-b from-brand-dark/25 via-brand-primary/20 to-brand-bright/10 bg-clip-text text-transparent',
    active:
      'bg-gradient-to-b from-brand-dark/45 via-brand-primary/35 to-brand-bright/20 bg-clip-text text-transparent',
  },
  glow: {
    inactive:
      'text-brand-accessible/10 drop-shadow-[0_0_14px_rgba(9,202,219,0.18)] group-hover:text-brand-accessible/20',
    active:
      'text-brand-accessible/25 drop-shadow-[0_0_20px_rgba(9,202,219,0.3)]',
  },
};

export function EditorialCard({
  item,
  index,
  isActive = false,
  onSelect,
  numberStyle = 'default',
  compact = false,
}) {
  const { prefersReducedMotion } = useDeviceCapabilities();
  const Icon = item.icon;
  const isInteractive = typeof onSelect === 'function';
  const ordinal = String(index + 1).padStart(2, 'O');
  const numberClass =
    NUMBER_STYLES[numberStyle]?.[isActive ? 'active' : 'inactive'] ||
    NUMBER_STYLES.default[isActive ? 'active' : 'inactive'];
  const lightBackdrop =
    item.lightBackdrop ||
    (index % 2 === 0
      ? 'radial-gradient(120% 90% at 15% 10%, rgba(9, 202, 219, 0.18) 0%, rgba(255, 255, 255, 0.92) 60%, #ffffff 100%)'
      : 'radial-gradient(120% 90% at 85% 15%, rgba(50, 229, 242, 0.16) 0%, rgba(246, 249, 251, 0.94) 58%, #ffffff 100%)');
  const darkBackdrop =
    item.backdrop ||
    (index % 2 === 0
      ? 'radial-gradient(120% 90% at 15% 10%, rgba(9, 202, 219, 0.38) 0%, rgba(13, 22, 36, 0.92) 58%, #070d16 100%)'
      : 'radial-gradient(120% 90% at 85% 15%, rgba(50, 229, 242, 0.34) 0%, rgba(14, 30, 46, 0.94) 55%, #070d16 100%)');

  const handlePointerMove = (event) => {
    if (event.pointerType !== 'mouse' || prefersReducedMotion) return;

    const bounds = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty('--cursor-x', `${event.clientX - bounds.left}px`);
    event.currentTarget.style.setProperty('--cursor-y', `${event.clientY - bounds.top}px`);
  };

  const handleKeyDown = (event) => {
    if (isInteractive && (event.key === 'Enter' || event.key === ' ')) {
      event.preventDefault();
      onSelect();
    }
  };

  return (
    <motion.article
      role={isInteractive ? 'button' : undefined}
      tabIndex={isInteractive ? 0 : undefined}
      aria-pressed={isInteractive ? isActive : undefined}
      onClick={onSelect}
      onKeyDown={handleKeyDown}
      onPointerMove={handlePointerMove}
      onMouseEnter={isInteractive ? onSelect : undefined}
      whileHover={prefersReducedMotion ? undefined : { y: -4 }}
      transition={{ type: 'spring', stiffness: 320, damping: 24 }}
      className={`group relative flex h-full w-full flex-col justify-between overflow-hidden rounded-[22px] border bg-bg-card text-left text-text-primary shadow-[0_16px_38px_-22px_rgba(8,127,140,0.4)] transition-[border-color,box-shadow,transform] duration-300 hover:border-brand-accessible/60 hover:shadow-cyan-glow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accessible focus-visible:ring-offset-4 focus-visible:ring-offset-bg-main dark:border-white/15 dark:bg-[#0b1320] dark:text-white dark:shadow-card-elevated dark:hover:border-brand-primary/60 ${
        compact ? 'min-h-[280px] p-4 sm:min-h-[390px] sm:p-6' : 'min-h-[360px] p-5 sm:min-h-[390px] sm:p-6'
      } ${
        isActive ? 'border-brand-accessible/60 shadow-cyan-glow dark:border-brand-primary/70' : 'border-border-cyan/45 dark:border-white/15'
      } ${isInteractive ? 'cursor-pointer' : 'cursor-default'}`}
    >
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 transition-opacity duration-500 dark:hidden ${
          isActive ? 'opacity-100' : 'opacity-75 group-hover:opacity-100'
        }`}
        style={{ background: lightBackdrop }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(135deg,rgba(9,202,219,0.12)_0%,transparent_52%,rgba(50,229,242,0.1)_100%)] opacity-80 transition-opacity duration-500 group-hover:opacity-100 dark:hidden"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-200 group-hover:opacity-100 dark:hidden"
        style={{
          background:
            'radial-gradient(260px circle at var(--cursor-x, 50%) var(--cursor-y, 50%), rgba(9, 202, 219, 0.24), transparent 72%)',
        }}
      />
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 hidden transition-opacity duration-500 dark:block ${
          isActive ? 'opacity-100' : 'opacity-80 group-hover:opacity-100'
        }`}
        style={{ background: darkBackdrop }}
      />

      {!prefersReducedMotion && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -translate-x-full skew-x-[-18deg] bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-1000 ease-out group-hover:translate-x-[200%] dark:via-white/10"
        />
      )}

      <span
        aria-hidden="true"
        className={`pointer-events-none absolute -bottom-8 right-1 font-mono text-[9rem] font-black leading-none transition-all duration-500 sm:text-[10rem] ${
          isActive ? 'translate-y-0' : 'translate-y-3 group-hover:translate-y-0'
        } ${numberClass}`}
        style={
          numberStyle === 'outline'
            ? {
                WebkitTextStroke: isActive
                  ? '1.5px color-mix(in srgb, var(--brand-accessible) 65%, transparent)'
                  : '1px color-mix(in srgb, var(--text-secondary) 40%, transparent)',
              }
            : undefined
        }
      >
        {ordinal}
      </span>
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-brand-primary/20 blur-2xl transition-all duration-500 group-hover:scale-125 dark:bg-brand-primary/25 ${
          isActive ? 'opacity-100' : 'opacity-40 group-hover:opacity-100'
        }`}
      />

      <div className="relative z-10 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span
            className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border backdrop-blur-md transition-all duration-300 group-hover:scale-110 group-hover:-rotate-6 ${
              isActive
                ? 'border-brand-primary/50 bg-brand-primary/15 text-brand-accessible dark:border-brand-bright/50 dark:bg-brand-primary/25 dark:text-white'
                : 'border-border-subtle bg-bg-secondary/80 text-brand-accessible group-hover:border-brand-primary/50 group-hover:bg-brand-primary/15 dark:border-white/25 dark:bg-white/15 dark:text-white/90'
            }`}
          >
            <Icon className="h-4 w-4" aria-hidden="true" />
          </span>
          <span
            className="font-mono text-xs text-text-muted transition-colors duration-300 group-hover:text-brand-accessible dark:text-white/70 dark:group-hover:text-brand-soft"
            aria-hidden="true"
          >
            {ordinal}
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <span className="inline-flex items-center rounded-full border border-border-subtle bg-bg-secondary/80 px-2.5 py-1 text-[11px] font-medium text-text-secondary backdrop-blur-md transition-colors duration-300 group-hover:border-brand-primary/40 group-hover:text-text-primary dark:border-white/20 dark:bg-white/15 dark:text-white/90 dark:group-hover:text-white">
            {item.tag || item.day}
          </span>
          <span
            aria-hidden="true"
            className={`inline-flex h-8 w-8 items-center justify-center rounded-full border backdrop-blur-md transition-all duration-300 ${
              isActive
                ? 'border-brand-primary/50 bg-brand-primary/15 text-brand-accessible dark:border-brand-bright/50 dark:bg-white/25 dark:text-white'
                : 'border-border-subtle bg-bg-secondary/70 text-text-muted group-hover:border-brand-primary/50 group-hover:bg-brand-primary/15 group-hover:text-brand-accessible dark:border-white/20 dark:bg-white/10 dark:text-white/80 dark:group-hover:bg-white/20'
            }`}
          >
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>
      </div>

      <div className={`relative z-10 flex flex-1 flex-col justify-start ${compact ? 'py-5 sm:py-8' : 'py-8'}`}>
        {item.metricValue != null && (
          <div className="flex items-start gap-1">
            <CountUp
              end={item.metricValue}
              suffix={item.metricSuffix}
              duration={1150}
              delay={index * 90}
              className="text-4xl font-extrabold tracking-tight text-text-primary transition-transform duration-300 group-hover:translate-x-0.5 dark:text-white sm:text-5xl"
            />
            <ArrowUpRight
              className="mt-1 h-5 w-5 text-brand-accessible transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 dark:text-brand-bright"
              aria-hidden="true"
            />
          </div>
        )}

        <h3
          className={`font-extrabold leading-[1.08] tracking-tight text-text-primary dark:text-white ${
            item.metricValue != null
              ? 'mt-3 text-2xl sm:text-[1.75rem]'
              : 'mt-1 max-w-[13rem] text-[2rem] sm:text-[2.25rem]'
          }`}
        >
          {item.title}
        </h3>
        <p className="mt-3 max-w-[16rem] text-sm leading-relaxed text-text-secondary dark:text-white/75 sm:text-[15px]">
          {item.description}
        </p>
      </div>
    </motion.article>
  );
}
