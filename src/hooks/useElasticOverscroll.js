import { useEffect } from 'react';
import { useMotionValue, useReducedMotion, useSpring } from 'framer-motion';

const MAX_PULL = 50; // max stretch in px
const WHEEL_STEP_MAX = 80; // clamp one wheel notch so a mouse wheel does not jump the page
const WHEEL_RESISTANCE = 0.6; // how much of the wheel delta turns into pull
const RELEASE_DELAY = 20; // ms without input before the page springs back
const EDGE_ZONE = 320; // px from an edge where the layer is pre-promoted for the GPU

// Soft, critically-damped-ish spring: follows input smoothly and settles without wobble.
const SPRING = { stiffness: 260, damping: 32, mass: 1, restDelta: 0.1, restSpeed: 0.1 };

const atTop = () => window.scrollY <= 0;
const atBottom = () =>
  window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 1;
const nearEdge = () =>
  window.scrollY <= EDGE_ZONE ||
  window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - EDGE_ZONE;

// Rubber-band curve: moves easily at first, gets harder the further you pull
const rubber = (distance) =>
  Math.sign(distance) * MAX_PULL * (1 - Math.exp(-Math.abs(distance) / 160));

/**
 * Elastic (rubber-band) overscroll at the top and bottom of the page.
 * Input only sets a *target*; a spring follows it every frame, so wheel notches and
 * touch moves are smoothed instead of stepping the page by whole pixels at once.
 *
 * Returns { y, willChange }: apply both to the page content wrapper
 * (`style={{ y, willChange }}`). `willChange` is only 'transform' near the page edges,
 * so the GPU layer is ready before a pull starts but isn't kept for the whole page.
 */
export function useElasticOverscroll() {
  const target = useMotionValue(0);
  const y = useSpring(target, SPRING);
  const willChange = useMotionValue('auto');
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return undefined;

    let raw = 0; // virtual pull distance (px), before the rubber-band curve
    let releaseTimer;
    let rafId = 0;

    const setLayer = () => {
      rafId = 0;
      const next = nearEdge() || raw !== 0 ? 'transform' : 'auto';
      if (willChange.get() !== next) willChange.set(next);
    };
    const scheduleLayer = () => {
      if (!rafId) rafId = window.requestAnimationFrame(setLayer);
    };

    const release = () => {
      raw = 0;
      target.set(0); // the spring animates y back to 0
      scheduleLayer();
    };

    // ---- Mouse wheel / trackpad ----
    const onWheel = (e) => {
      const dy = Math.max(-WHEEL_STEP_MAX, Math.min(WHEEL_STEP_MAX, e.deltaY));
      const pullingTop = dy < 0 && atTop();
      const pullingBottom = dy > 0 && atBottom();
      const unwinding = (raw > 0 && dy > 0) || (raw < 0 && dy < 0);

      if (!pullingTop && !pullingBottom && !unwinding) return;

      // raw > 0 means the page is pulled down (top edge), raw < 0 pulled up (bottom edge)
      let next = raw - dy * WHEEL_RESISTANCE;
      // crossing zero while unwinding means the pull is over: hand control back to normal scroll
      if (unwinding && Math.sign(next) !== Math.sign(raw)) next = 0;
      raw = next;

      target.set(rubber(raw));
      scheduleLayer();

      window.clearTimeout(releaseTimer);
      releaseTimer = window.setTimeout(release, RELEASE_DELAY);
    };

    // ---- Touch ----
    let lastY = 0;
    let base = 0;
    let edge = null; // 'top' | 'bottom' | null

    const onTouchStart = (e) => {
      lastY = e.touches[0].clientY;
      edge = null;
      scheduleLayer();
    };

    const onTouchMove = (e) => {
      const cy = e.touches[0].clientY;
      const step = cy - lastY;
      lastY = cy;

      if (!edge) {
        if (step > 0 && atTop()) edge = 'top';
        else if (step < 0 && atBottom()) edge = 'bottom';
        if (edge) base = cy;
      }
      if (!edge) return;

      const d = cy - base;
      if ((edge === 'top' && d <= 0) || (edge === 'bottom' && d >= 0)) {
        edge = null;
        y.jump(0);
        target.set(0);
        return;
      }
      if (e.cancelable) e.preventDefault();
      // A finger should be tracked 1:1 with no spring lag, so jump instead of animating.
      const v = rubber(d);
      raw = d;
      target.set(v);
      y.jump(v);
    };

    const onTouchEnd = () => {
      if (edge) {
        edge = null;
        release(); // spring from the finger position back to 0
      }
    };

    window.addEventListener('wheel', onWheel, { passive: true });
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: false });
    window.addEventListener('touchend', onTouchEnd, { passive: true });
    window.addEventListener('touchcancel', onTouchEnd, { passive: true });
    window.addEventListener('scroll', scheduleLayer, { passive: true });
    window.addEventListener('resize', scheduleLayer, { passive: true });
    scheduleLayer();

    return () => {
      window.clearTimeout(releaseTimer);
      if (rafId) window.cancelAnimationFrame(rafId);
      y.jump(0);
      target.set(0);
      willChange.set('auto');
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onTouchEnd);
      window.removeEventListener('touchcancel', onTouchEnd);
      window.removeEventListener('scroll', scheduleLayer);
      window.removeEventListener('resize', scheduleLayer);
    };
  }, [prefersReducedMotion, y, target, willChange]);

  return { y, willChange };
}
