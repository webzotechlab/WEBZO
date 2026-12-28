import { useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { techCategories, techStack } from '../../data/tech';
import { Section } from '../ui/Section';
import { SectionHeading } from '../ui/SectionHeading';
import { TechLogo, getTechBrandColor } from './TechLogo';

function TechTile({ item, isDuplicate = false }) {
  const brandColor = getTechBrandColor(item.name);
  const slug = item.name.toLowerCase().replace(/\s+/g, '-');
  const tooltipId = isDuplicate ? undefined : `tooltip-${slug}`;

  return (
    <>
      <div
        className="group/tile relative shrink-0"
        aria-hidden={isDuplicate ? 'true' : undefined}
      >
        {/* Ambient outer halo glow on hover */}
        <span
          aria-hidden="true"
         className="pointer-events-none absolute -inset-1 rounded-2xl opacity-0 blur-lg transition-all duration-300 group-hover/tile:-translate-y-1 group-hover/tile:opacity-85 group-focus-within/tile:-translate-y-1 group-focus-within/tile:opacity-85"
          style={{
            background: `radial-gradient(circle at center, ${brandColor}55, transparent 72%)`,
          }}
        />

        <button
          type="button"
          tabIndex={isDuplicate ? -1 : undefined}
          aria-describedby={tooltipId}
          className="relative flex min-h-[52px] items-center gap-2.5 rounded-xl border border-border-subtle/80 bg-bg-card/80 px-4 py-2 text-left backdrop-blur-sm transition-all duration-300 ease-out hover:-translate-y-1 hover:border-transparent hover:bg-bg-elevated focus-visible:-translate-y-1 focus-visible:border-transparent focus-visible:bg-bg-elevated"
        >
          {/* Multi-layered luminous brand glow + glowing rim on hover */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-xl opacity-0 transition-opacity duration-300 group-hover/tile:opacity-100 group-focus-within/tile:opacity-100"
            style={{
              boxShadow: `0 0 28px 0px ${brandColor}66, 0 10px 34px -4px ${brandColor}4d, inset 0 0 18px -4px ${brandColor}33, inset 0 0 0 1.5px ${brandColor}99`,
            }}
          />

          {/* Brand logo with soft radial spotlight on hover */}
          <span className="relative flex h-11 w-11 shrink-0 items-center justify-center transition-all duration-300 grayscale opacity-65 group-hover/tile:scale-110 group-hover/tile:grayscale-0 group-hover/tile:opacity-100 group-focus-within/tile:scale-110 group-focus-within/tile:grayscale-0 group-focus-within/tile:opacity-100">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-full opacity-0 blur-md transition-opacity duration-300 group-hover/tile:opacity-90 group-focus-within/tile:opacity-90"
              style={{ backgroundColor: `${brandColor}40` }}
            />
            <TechLogo name={item.name} className="relative h-10 w-10" />
          </span>

          {/* Tech name */}
          <span className="relative whitespace-nowrap text-sm font-semibold tracking-tight text-text-secondary transition-colors duration-300 group-hover/tile:text-text-primary group-focus-within/tile:text-text-primary">
            {item.name}
          </span>
        </button>

        {/* Floating dark pill tooltip (matches reference aesthetic) */}
        <div
          id={tooltipId}
          role={isDuplicate ? undefined : 'tooltip'}
          className="pointer-events-none invisible absolute bottom-full left-1/2 z-30 mb-3 w-max max-w-[240px] -translate-x-1/2 translate-y-1 rounded-xl border border-white/10 bg-[#111419] px-3.5 py-2 text-xs text-[#f5f8fa] opacity-0 shadow-xl transition-all duration-200 ease-out group-hover/tile:visible group-hover/tile:translate-y-0 group-hover/tile:opacity-100 group-focus-within/tile:visible group-focus-within/tile:translate-y-0 group-focus-within/tile:opacity-100"
        >
          <div className="flex items-center gap-2 font-semibold">
            <span
              className="h-2 w-2 shrink-0 rounded-full"
              style={{ backgroundColor: brandColor }}
            />
            <span>{item.name}</span>
            <span className="ml-auto font-mono text-[10px] font-normal uppercase tracking-wider text-[#a6b2bd]">
              {item.category}
            </span>
          </div>
          <p className="mt-1 text-[11px] leading-snug text-[#a6b2bd]">
            {item.tooltip}
          </p>
          {/* Caret arrow */}
          <span
            aria-hidden="true"
            className="absolute left-1/2 top-full -translate-x-1/2 border-4 border-transparent border-t-[#111419]"
          />
        </div>
      </div>
    </>

  );
}

function MarqueeRow({ items, rowKey }) {
  return (
    <div
      className="group/row flex overflow-x-clip pb-8 pt-20"
      style={{
        maskImage:
          'linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)',
        WebkitMaskImage:
          'linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)',
      }}
    >
      <div className="flex w-max animate-marquee gap-6 pr-6 [animation-duration:70s] group-hover/row:[animation-play-state:paused] group-focus-within/row:[animation-play-state:paused]">
        {items.map((item) => (
          <TechTile key={`${rowKey}-${item.name}`} item={item} />
        ))}
        {items.map((item) => (
          <TechTile
            key={`${rowKey}-dup-${item.name}`}
            item={item}
            isDuplicate
          />
        ))}
      </div>
    </div>
  );
}

export function TechStackSection() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const prefersReducedMotion = useReducedMotion();

  const filteredTech = useMemo(() => {
    if (selectedCategory === 'All') return techStack;
    return techStack.filter((t) => t.category === selectedCategory);
  }, [selectedCategory]);

  const showMarquee = !prefersReducedMotion && filteredTech.length >= 4;

  return (
    <Section id="tech-stack" variant="secondary" ariaLabelledBy="tech-stack-heading">
      <div className="flex flex-col items-start ">
        <SectionHeading
          id="tech-stack-heading"
          eyebrow="Tools &amp; Ecosystem"
          title="Our Technology Stack"
          description="Battle-tested frameworks and cloud primitives chosen for reliability and long-term maintainability."
          className="mb-0 sm:mb-0"
        />

        {/* Sleek Segmented Category Filter */}
        <div
          className="inline-flex w-fit flex-wrap gap-1.5 rounded-2xl border border-border-subtle bg-bg-card/80 p-1.5 backdrop-blur-sm"
          role="group"
          aria-label="Filter technologies by category"
        >
          {techCategories.map((category) => {
            const isPressed = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={isPressed}
                onClick={() => setSelectedCategory(category)}
                className={`relative min-h-[40px] rounded-xl px-4 py-1.5 text-sm font-medium transition-colors ${isPressed
                    ? 'text-brand-accessible'
                    : 'text-text-secondary hover:text-text-primary'
                  }`}
              >
                {isPressed && !prefersReducedMotion && (
                  <motion.span
                    layoutId="tech-category-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-xl border border-border-cyan bg-brand-primary/15 shadow-sm"
                    aria-hidden="true"
                  />
                )}
                {isPressed && prefersReducedMotion && (
                  <span
                    className="absolute inset-0 rounded-xl border border-border-cyan bg-brand-primary/15"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Borderless Marquee Showcase Stage */}
      <div className="relative mt-6">

        {showMarquee ? (
          <div className="relative py-2">
            <MarqueeRow items={filteredTech} rowKey={`cat-${selectedCategory}`} />
          </div>
        ) : (
          <div className="relative flex flex-wrap items-center justify-center gap-5 px-6 pb-10 pt-20 md:px-8 sm:px-10">
            {filteredTech.map((item) => (
              <TechTile key={item.name} item={item} />
            ))}
          </div>
        )}
      </div>
    </Section>
  );
}
