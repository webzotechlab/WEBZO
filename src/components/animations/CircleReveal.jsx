import { useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { siteConfig } from '../../data/siteConfig';

const STORAGE_KEY = 'webzo-intro-seen';
const INTRO_MS = 550; // logo draws / fades in on the cover
const HOLD_MS = 450; // brief rest before the circle starts to open
const EXPAND_MS = 700; // tiny circle -> full screen
const START_RADIUS = 0; // px, the opening starts from nothing (no dot while the logo shows)
const MARK_RADIUS = 18; // px, radius of the logo ring
const MARK_LENGTH = 2 * Math.PI * MARK_RADIUS;
const LOGO_ASPECT = 44 / 422; // webzo-logo.png height / width

// "Smootherstep": zero velocity AND zero acceleration at both ends, so the
// circle drifts out of rest and settles into full screen with no visible kick.
const smoother = (t) => t * t * t * (t * (t * 6 - 15) + 10);
const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);
const clamp01 = (t) => Math.min(1, Math.max(0, t));

function shouldPlay() {
  if (typeof window === 'undefined') return false;
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return false;
  try {
    return window.sessionStorage.getItem(STORAGE_KEY) !== '1';
  } catch {
    return true;
  }
}

/**
 * Circular entrance reveal with the Webzo logo.
 * The logo draws in on a full-screen cover; then a tiny circle at the centre
 * eases outward, cutting through the logo and revealing the homepage. Rendered
 * as vector SVG (no CSS masks) so every frame is crisp and smooth.
 * Plays once per browser session; skipped when reduced motion is preferred.
 */
export function CircleReveal() {
  const [active, setActive] = useState(shouldPlay);
  const svgRef = useRef(null);
  const clipPathRef = useRef(null);
  const logoRef = useRef(null);
  const markRef = useRef(null);
  const dotRef = useRef(null);
  const wordRef = useRef(null);
  const glowRef = useRef(null);
  const ringRef = useRef(null);

  // Lock scroll while the reveal plays.
  useLayoutEffect(() => {
    if (!active) {
      // Not playing (already seen / reduced motion): drop the pre-paint cover from index.html.
      document.documentElement.classList.remove('webzo-intro');
      return undefined;
    }
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = 'hidden';
    window.scrollTo(0, 0);
    return () => {
      root.style.overflow = previous;
    };
  }, [active]);

  // Layout effect: the first frame is painted before the browser shows anything.
  useLayoutEffect(() => {
    if (!active) return undefined;

    const svg = svgRef.current;
    const clipPath = clipPathRef.current;
    const logo = logoRef.current;
    const mark = markRef.current;
    const dot = dotRef.current;
    const word = wordRef.current;
    const glow = glowRef.current;
    const ring = ringRef.current;
    if (!svg || !clipPath || !logo || !mark || !dot || !glow || !ring) return undefined;

    let frameId = 0;
    let startTime = 0;

    const render = (elapsed) => {
      const W = window.innerWidth;
      const H = window.innerHeight;
      const cx = W / 2;
      const cy = H / 2;
      const maxRadius = Math.hypot(cx, cy) + 24;

      const intro = clamp01(elapsed / INTRO_MS);
      const expand = clamp01((elapsed - INTRO_MS - HOLD_MS) / EXPAND_MS);
      const eased = smoother(expand);
      const radius = START_RADIUS + (maxRadius - START_RADIUS) * eased;

      svg.setAttribute('viewBox', `0 0 ${W} ${H}`);

      // Cover = full-screen rectangle with a circular hole (even-odd rule).
      clipPath.setAttribute(
        'd',
        `M0 0H${W}V${H}H0Z M${cx - radius} ${cy}a${radius} ${radius} 0 1 0 ${radius * 2} 0a${radius} ${radius} 0 1 0 ${-radius * 2} 0Z`,
      );

      // --- Logo: ring draws itself, dot pops in, wordmark rises into place.
      const markY = cy - 36;
      const ringProgress = easeOutCubic(clamp01(intro / 0.7));
      mark.setAttribute('cx', cx);
      mark.setAttribute('cy', markY);
      mark.setAttribute('transform', `rotate(-90 ${cx} ${markY})`);
      mark.setAttribute('stroke-dashoffset', MARK_LENGTH * (1 - ringProgress));

      const dotProgress = easeOutCubic(clamp01((intro - 0.45) / 0.4));
      dot.setAttribute('cx', cx - 6.75);
      dot.setAttribute('cy', markY - 6.75);
      dot.setAttribute('r', 4.5 * dotProgress);

      const logoWidth = Math.min(300, W * 0.6);
      const logoHeight = logoWidth * LOGO_ASPECT;
      const wordProgress = easeOutCubic(clamp01((intro - 0.3) / 0.7));
      if (word) {
        word.setAttribute('x', cx - logoWidth / 2);
        word.setAttribute('y', cy + 12 + (1 - wordProgress) * 10);
        word.setAttribute('width', logoWidth);
        word.setAttribute('height', logoHeight);
        word.setAttribute('opacity', wordProgress);
      }

      // Logo drifts forward slightly and softly fades while the circle opens.
      const logoScale = 1 + 0.06 * eased;
      logo.setAttribute(
        'transform',
        `translate(${cx} ${cy}) scale(${logoScale}) translate(${-cx} ${-cy})`,
      );
      logo.setAttribute('opacity', 1 - clamp01((expand - 0.25) / 0.45));

      // Glowing edge that follows the opening, then fades out.
      // The glowing edge only exists once the circle starts opening (no dot before that).
      const edge = clamp01(expand * 12) * 0.9 * (1 - clamp01((expand - 0.04) / 0.8));
      for (const el of [glow, ring]) {
        el.setAttribute('cx', cx);
        el.setAttribute('cy', cy);
        el.setAttribute('r', radius);
      }
      glow.setAttribute('opacity', edge * 0.35);
      ring.setAttribute('opacity', edge);
    };

    const tick = (now) => {
      if (!startTime) startTime = now;
      const elapsed = now - startTime;
      render(elapsed);

      if (elapsed < INTRO_MS + HOLD_MS + EXPAND_MS) {
        frameId = window.requestAnimationFrame(tick);
      } else {
        try {
          window.sessionStorage.setItem(STORAGE_KEY, '1');
        } catch {
          /* storage unavailable, the reveal simply plays again next visit */
        }
        setActive(false);
      }
    };

    render(0);
    // The SVG cover is now in place, so hand over from the index.html pre-cover in the same paint.
    document.documentElement.classList.remove('webzo-intro');
    frameId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frameId);
  }, [active]);

  if (!active) return null;

  return createPortal(
    <svg
      ref={svgRef}
      aria-hidden="true"
      width="100%"
      height="100%"
      preserveAspectRatio="none"
      className="fixed inset-0 z-[200] h-full w-full"
    >
      {/* Everything inside this group is only visible on the cover; the growing
          circular hole cuts through it and reveals the homepage underneath. */}
      <g style={{ clipPath: 'url(#webzo-reveal-clip)' }}>
        <rect width="100%" height="100%" fill="var(--bg-main)" />

        <g ref={logoRef}>
          <circle
            ref={markRef}
            r={MARK_RADIUS}
            fill="none"
            stroke="var(--brand-accessible)"
            strokeWidth="3"
            strokeLinecap="round"
            strokeDasharray={MARK_LENGTH}
            strokeDashoffset={MARK_LENGTH}
          />
          <circle ref={dotRef} r="0" fill="var(--brand-accessible)" />
          {siteConfig.logoUrl && (
            <image
              ref={wordRef}
              href={siteConfig.logoUrl}
              preserveAspectRatio="xMidYMid meet"
              opacity="0"
              className="dark:brightness-0 dark:invert"
            />
          )}
        </g>
      </g>

      <clipPath id="webzo-reveal-clip" clipPathUnits="userSpaceOnUse">
        <path ref={clipPathRef} clipRule="evenodd" fillRule="evenodd" d="M0 0H9999V9999H0Z" />
      </clipPath>

      {/* Glowing edge of the opening */}
      <circle ref={glowRef} fill="none" stroke="var(--brand-primary)" strokeWidth="14" opacity="0" />
      <circle ref={ringRef} fill="none" stroke="var(--brand-bright)" strokeWidth="1.5" opacity="0" />
    </svg>,
    document.body,
  );
}
