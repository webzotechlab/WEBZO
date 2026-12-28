import { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

/**
 * Returns whether the user has a fine pointer (mouse/trackpad) and whether motion is allowed.
 */
export function useDeviceCapabilities() {
  const prefersReducedMotion = useReducedMotion();
  const [hasFinePointer, setHasFinePointer] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const update = () => setHasFinePointer(mq.matches);
    update();
    mq.addEventListener?.('change', update);
    return () => mq.removeEventListener?.('change', update);
  }, []);

  return {
    prefersReducedMotion: Boolean(prefersReducedMotion),
    canTilt: hasFinePointer && !prefersReducedMotion,
  };
}
