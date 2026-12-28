import { useRef } from 'react';
import { Link } from 'react-router-dom';

/**
 * Footer text link with a cursor-following spotlight glow.
 * Glow position is driven by --mx / --my CSS variables (see index.css).
 */
export function SpotlightLink({ to, children, className = '' }) {
  const ref = useRef(null);

  const handleMove = (event) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${event.clientX - rect.left}px`);
    el.style.setProperty('--my', `${event.clientY - rect.top}px`);
  };

  return (
    <Link
      ref={ref}
      to={to}
      onPointerMove={handleMove}
      className={`spotlight-link ${className}`}
    >
      <span className="spotlight-link__label">{children}</span>
    </Link>
  );
}
