import { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';

export function CountUp({
  end,
  decimals = 0,
  duration = 1500,
  delay = 0,
  prefix = '',
  suffix = '',
  padZero = false,
  triggerOnMount = false,
  className = '',
}) {
  const prefersReducedMotion = useReducedMotion();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.25 });
  const shouldStart = triggerOnMount || isInView;
  const [value, setValue] = useState(prefersReducedMotion ? end : 0);

  useEffect(() => {
    if (prefersReducedMotion) {
      setValue(end);
      return;
    }
    if (!shouldStart) return;

    let rafId;
    let delayTimer;
    let startTime = null;

    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(end * eased);
      if (progress < 1) {
        rafId = window.requestAnimationFrame(step);
      } else {
        setValue(end);
      }
    };

    if (delay > 0) {
      delayTimer = window.setTimeout(() => {
        rafId = window.requestAnimationFrame(step);
      }, delay);
    } else {
      rafId = window.requestAnimationFrame(step);
    }

    return () => {
      if (delayTimer) window.clearTimeout(delayTimer);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [end, duration, delay, shouldStart, prefersReducedMotion]);

  const raw = decimals > 0 ? value.toFixed(decimals) : Math.round(value).toString();
  const formatted = padZero && decimals === 0 && raw.length < 2 ? `0${raw}` : raw;

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}
