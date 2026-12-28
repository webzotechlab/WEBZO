import { useEffect, useRef } from 'react';
import { siteConfig } from '../../data/siteConfig';

/**
 * Large outlined brand wordmark. A soft spotlight follows the cursor and fills
 * the letters under it with a cyan -> blue -> white gradient (see index.css).
 * The pointer position is eased with requestAnimationFrame for a smooth feel.
 */
export function SpotlightWordmark({ className = '' }) {
  const rootRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const target = { x: 0, y: 0 };
    const current = { x: 0, y: 0 };
    let frame = 0;
    let active = false;

    const apply = () => {
      root.style.setProperty('--mx', `${current.x}px`);
      root.style.setProperty('--my', `${current.y}px`);
    };

    const tick = () => {
      const ease = reduceMotion ? 1 : 0.14;
      current.x += (target.x - current.x) * ease;
      current.y += (target.y - current.y) * ease;
      apply();
      const settled =
        Math.abs(target.x - current.x) < 0.3 && Math.abs(target.y - current.y) < 0.3;
      frame = active || !settled ? requestAnimationFrame(tick) : 0;
    };

    const start = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };

    const setTarget = (event) => {
      const rect = root.getBoundingClientRect();
      target.x = event.clientX - rect.left;
      target.y = event.clientY - rect.top;
    };

    const onEnter = (event) => {
      setTarget(event);
      current.x = target.x;
      current.y = target.y;
      active = true;
      root.dataset.active = 'true';
      start();
    };
    const onMove = (event) => {
      setTarget(event);
      start();
    };
    const onLeave = () => {
      active = false;
      root.dataset.active = 'false';
    };

    root.addEventListener('pointerenter', onEnter);
    root.addEventListener('pointermove', onMove);
    root.addEventListener('pointerleave', onLeave);
    return () => {
      root.removeEventListener('pointerenter', onEnter);
      root.removeEventListener('pointermove', onMove);
      root.removeEventListener('pointerleave', onLeave);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  const label = siteConfig.companyName;

  return (
    <div
      ref={rootRef}
      data-active="false"
      className={`spotlight-wordmark ${className}`}
      role="img"
      aria-label={label}
    >
      <span className="spotlight-wordmark__outline" aria-hidden="true">
        {label}
      </span>
      <span className="spotlight-wordmark__fill" aria-hidden="true">
        {label}
      </span>
    </div>
  );
}
