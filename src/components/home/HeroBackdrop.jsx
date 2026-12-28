import { useEffect, useRef } from 'react';
import { createWaterRipple } from '../../utils/waterRipple';

/**
 * Hero background.
 *  - Default / fallback: drifting aurora glows + masked grid in pure CSS.
 *  - When WebGL2 is available and motion is allowed, a water-surface canvas takes over:
 *    cursor ripples and raindrops refract the glows, grid, light reflections and the
 *    hero text marked with [data-water-text] (see utils/waterRipple.js).
 * Styles live in styles/index.css.
 */
export function HeroBackdrop() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const host = canvas?.closest('section');
    if (!canvas || !host) return undefined;
    const ripple = createWaterRipple({ canvas, host });
    return () => ripple?.destroy();
  }, []);

  return (
    <div
      className="hero-backdrop pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden="true"
    >
      <div className="hero-backdrop__css">
        <div className="hero-backdrop__grid" />
        <span className="hero-aurora hero-aurora--a" />
        <span className="hero-aurora hero-aurora--b" />
        <span className="hero-aurora hero-aurora--c" />
        <div className="hero-backdrop__fade" />
      </div>
      <canvas ref={canvasRef} className="hero-water-canvas" />
    </div>
  );
}
