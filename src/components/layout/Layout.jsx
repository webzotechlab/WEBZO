import { useEffect, useRef } from 'react';
import { useDispatch } from 'react-redux';
import { useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useElasticOverscroll } from '../../hooks/useElasticOverscroll';
import { setHeaderScrolled, setShowBackToTop } from '../../features/ui/uiSlice';
import { Header } from './Header';
import { Footer } from './Footer';
import { NavigationOverlay } from '../navigation/NavigationOverlay';
import { HelpWidget } from '../common/HelpWidget';

export function Layout({ children }) {
  const dispatch = useDispatch();
  const location = useLocation();
  const menuButtonRef = useRef(null);
  const mainRef = useRef(null);
  const isFirstRender = useRef(true);
  const { y: elasticY, willChange: elasticWillChange } = useElasticOverscroll();

  // Track scroll for sticky header blur and Back-to-Top visibility
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      dispatch(setHeaderScrolled(y > 24));
      dispatch(setShowBackToTop(y > 420));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [dispatch]);

  // On route change: scroll to hash or top, and move focus to <main>
  useEffect(() => {
    if (location.hash) {
      const targetId = location.hash.slice(1);
      const timer = window.setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 60);
      return () => window.clearTimeout(timer);
    }

    window.scrollTo(0, 0);

    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    mainRef.current?.focus({ preventScroll: true });
  }, [location.pathname, location.hash]);

  return (
    <div className="flex min-h-screen flex-col bg-bg-main text-text-primary">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-brand-primary focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-[#111419]"
      >
        Skip to main content
      </a>

      <Header ref={menuButtonRef} />
      <NavigationOverlay triggerRef={menuButtonRef} />

      <motion.div
        style={{ y: elasticY, willChange: elasticWillChange }}
        className="flex flex-1 flex-col"
      >
        <main
          id="main-content"
          ref={mainRef}
          tabIndex={-1}
          className="flex-1 focus:outline-none"
        >
          {children}
        </main>

        <Footer />
      </motion.div>
      <HelpWidget />
    </div>
  );
}
