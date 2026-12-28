import { useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { closeOverlay, selectIsOverlayOpen } from '../../features/navigation/navigationSlice';

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'Services', to: '/services' },
  { label: 'Process', to: '/process' },
  { label: 'Work', to: '/work' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export function NavigationOverlay({ triggerRef }) {
  const dispatch = useDispatch();
  const isOpen = useSelector(selectIsOverlayOpen);
  const location = useLocation();
  const prefersReducedMotion = useReducedMotion();

  const menuRef = useRef(null);
  const navLinksRef = useRef([]);

  const handleClose = () => {
    dispatch(closeOverlay());
  };

  useEffect(() => {
    if (!isOpen) return;

    const handlePointerDown = (event) => {
      if (
        !menuRef.current?.contains(event.target) &&
        !triggerRef?.current?.contains(event.target)
      ) {
        dispatch(closeOverlay());
      }
    };

    const handleKeyDown = (event) => {
      if (event.key !== 'Escape') return;
      dispatch(closeOverlay());
      triggerRef?.current?.focus();
    };

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, dispatch, triggerRef]);

  useEffect(() => {
    dispatch(closeOverlay());
  }, [dispatch, location.pathname, location.hash]);

  useEffect(() => {
    if (!isOpen) return undefined;

    const desktopQuery = window.matchMedia('(min-width: 851px)');
    const closeOnDesktop = () => {
      if (desktopQuery.matches) dispatch(closeOverlay());
    };

    closeOnDesktop();
    desktopQuery.addEventListener('change', closeOnDesktop);
    return () => desktopQuery.removeEventListener('change', closeOnDesktop);
  }, [isOpen, dispatch]);

  const handleLinkKeyDown = (e, index) => {
    const links = navLinksRef.current.filter(Boolean);
    if (!links.length) return;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      links[(index + 1) % links.length]?.focus();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      links[(index - 1 + links.length) % links.length]?.focus();
    } else if (e.key === 'Home') {
      e.preventDefault();
      links[0]?.focus();
    } else if (e.key === 'End') {
      e.preventDefault();
      links[links.length - 1]?.focus();
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          ref={menuRef}
          id="nav-overlay"
          initial={prefersReducedMotion ? false : { opacity: 0, y: -8, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -6, scale: 0.98 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.18, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-x-3 top-[4.25rem] z-50 mx-auto w-auto max-w-6xl origin-top-right sm:inset-x-5 sm:top-[4.75rem] min-[851px]:hidden"
        >
          <div className="navbar-glass max-h-[calc(100vh-5.5rem)] overflow-y-auto rounded-2xl border p-2 shadow-card-elevated sm:p-3">
            <nav aria-label="Mobile navigation">
              <ul className="grid gap-1">
                {NAV_ITEMS.map((item, idx) => (
                  <motion.li
                    key={item.to}
                    initial={prefersReducedMotion ? false : { opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: prefersReducedMotion ? 0 : 0.25,
                      delay: prefersReducedMotion ? 0 : idx * 0.04,
                    }}
                  >
                    <NavLink
                      ref={(el) => {
                        navLinksRef.current[idx] = el;
                      }}
                      to={item.to}
                      onClick={handleClose}
                      onKeyDown={(e) => handleLinkKeyDown(e, idx)}
                      end={item.to === '/'}
                      className={({ isActive }) =>
                        `flex min-h-11 w-full min-w-0 items-center justify-between gap-3 rounded-xl border px-3 py-2 text-sm font-semibold transition-[color,background-color,border-color,box-shadow] duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary sm:px-4 ${
                          isActive
                            ? 'nav-link-glass text-text-primary'
                            : 'border-transparent text-text-secondary hover:border-border-cyan hover:bg-bg-elevated/60 hover:text-text-primary'
                        }`
                      }
                    >
                      <span>{item.label}</span>
                      <ArrowRight className="h-4 w-4 shrink-0 text-brand-accessible" aria-hidden="true" />
                    </NavLink>
                  </motion.li>
                ))}
              </ul>
            </nav>

            <div className="mt-2 border-t border-border-subtle pt-2">
              <Link
                to="/start-project"
                onClick={handleClose}
                className="navbar-cta inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border px-4 text-sm font-semibold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary"
              >
                <span>Start a Project</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
