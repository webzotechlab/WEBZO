import { lazy, Suspense } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Provider } from 'react-redux';
import { HelmetProvider } from 'react-helmet-async';
import { MotionConfig } from 'framer-motion';
import { store } from './store';
import { Layout } from './components/layout/Layout';
import { PageSkeleton } from './components/ui/Skeletons';

const Home = lazy(() => import('./pages/Home'));
const Services = lazy(() => import('./pages/Services'));
const Process = lazy(() => import('./pages/Process'));
const Work = lazy(() => import('./pages/Work'));
const About = lazy(() => import('./pages/About'));
const Contact = lazy(() => import('./pages/Contact'));
const StartProject = lazy(() => import('./pages/StartProject'));
const PrivacyPolicy = lazy(() =>
  import('./pages/Legal').then((m) => ({ default: m.PrivacyPolicy }))
);
const TermsConditions = lazy(() =>
  import('./pages/Legal').then((m) => ({ default: m.TermsConditions }))
);
const NotFound = lazy(() => import('./pages/NotFound'));

export default function App() {
  return (
    <Provider store={store}>
      <HelmetProvider>
        <MotionConfig reducedMotion="user">
          <BrowserRouter>
            <Layout>
              <Suspense fallback={<PageSkeleton />}>
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/services" element={<Services />} />
                  <Route path="/process" element={<Process />} />
                  <Route path="/work" element={<Work />} />
                  <Route path="/about" element={<About />} />
                  <Route path="/contact" element={<Contact />} />
                  <Route path="/start-project" element={<StartProject />} />
                  <Route path="/privacy" element={<PrivacyPolicy />} />
                  <Route path="/terms" element={<TermsConditions />} />
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </Suspense>
            </Layout>
          </BrowserRouter>
        </MotionConfig>
      </HelmetProvider>
    </Provider>
  );
}
