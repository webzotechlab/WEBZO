import { forwardRef } from 'react';
import { flushSync } from 'react-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Link, NavLink } from 'react-router-dom';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { selectThemeMode, toggleTheme } from '../../features/theme/themeSlice';
import { toggleOverlay, selectIsOverlayOpen } from '../../features/navigation/navigationSlice';
import { LogoMark } from '../common/LogoMark';

const HEADER_LINKS = [
  { label: 'Services', to: '/services' },
  { label: 'Process', to: '/process' },
  { label: 'Work', to: '/work' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export const Header = forwardRef(function Header(_, menuButtonRef) {
  const dispatch = useDispatch();
  const theme = useSelector(selectThemeMode);
  const isOverlayOpen = useSelector(selectIsOverlayOpen);

  const handleThemeToggle = () => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Fallback: no View Transitions support or reduced motion -> instant switch
    if (!document.startViewTransition || reduceMotion) {
      dispatch(toggleTheme());
      return;
    }

    document.startViewTransition(() => {
      flushSync(() => dispatch(toggleTheme()));
    });
  };

  return (
    <header className="sticky top-0 z-40 w-full px-3 pt-3 sm:px-5 sm:pt-4">
      <div className="navbar-glass mx-auto flex h-14 max-w-6xl items-center justify-between gap-2 rounded-full border px-2 sm:h-[3.75rem] sm:gap-3 sm:px-3.5">
        <Link
          to="/"
          className="inline-flex min-h-11 shrink-0 items-center rounded-full px-2 transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary"
        >
          <LogoMark showMobileLogo />
        </Link>


        <nav aria-label="Main navigation" className="hidden items-center min-[851px]:flex">
          {HEADER_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `inline-flex h-9 items-center rounded-full border px-2.5 text-sm font-medium transition-[color,background-color,border-color,box-shadow,backdrop-filter] duration-200 lg:px-3.5 ${isActive
                  ? 'navbar-link-glass text-text-primary'
                  : 'border-transparent text-text-secondary hover:text-text-primary'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={handleThemeToggle}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            className="navbar-icon-btn inline-flex h-9 w-9 items-center justify-center rounded-full border text-text-secondary transition-colors duration-200 hover:text-text-primary"
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <Link
            to="/start-project"
            className="navbar-cta hidden min-h-9 items-center justify-center rounded-full border px-3.5 text-sm font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary sm:inline-flex sm:px-4"
          >
            Start a Project
          </Link>

          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => dispatch(toggleOverlay())}
            aria-expanded={isOverlayOpen}
            aria-controls="nav-overlay"
            aria-label={isOverlayOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="navbar-icon-btn inline-flex h-9 w-9 items-center justify-center rounded-full border text-text-primary transition-colors duration-200 min-[851px]:hidden"
          >
            {isOverlayOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
});
