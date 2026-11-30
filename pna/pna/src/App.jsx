import { useState, useEffect, useRef, useCallback, lazy, Suspense } from 'react';
import { Helmet } from 'react-helmet-async';
import logo from './assets/logo.png';
import Header from './components/Header';
import Hero from './components/Hero';
import LatestNews from './components/LatestNews';
import AboutUs from './components/AboutUs';
import Services from './components/Services';
import CTABanner from './components/CTABanner';
import Footer from './components/Footer';

const ThreeTransitionVeil = lazy(() => import('./components/ThreeTransitionVeil'));
const AboutUsPage = lazy(() => import('./components/AboutUsPage'));
const OurTeamPage = lazy(() => import('./components/OurTeamPage'));
const CareersPage = lazy(() => import('./components/CareersPage'));
const ServiceDetailPage = lazy(() => import('./components/ServiceDetailPage'));
const ContactUs = lazy(() => import('./components/ContactUs'));
const NewsletterAdminPage = lazy(() => import('./components/NewsletterAdminPage'));

const VALID_PAGES = new Set([
  'home',
  'services',
  'service-detail',
  'about',
  'team',
  'careers',
  'contact',
  'newsletter-admin',
]);
const DEFAULT_SERVICE_ID = 'statutory-internal-audit';
const SESSION_KEY = 'pna_nav_state';

function parsePathname(pathname) {
  const clean = (pathname || '/').replace(/\/+$/, '') || '/';
  if (clean === '/') {
    return { page: 'home', serviceId: null };
  }
  if (clean.startsWith('/services/')) {
    const serviceId = clean.slice('/services/'.length);
    return { page: 'service-detail', serviceId: serviceId || DEFAULT_SERVICE_ID };
  }
  const slug = clean.slice(1);
  if (VALID_PAGES.has(slug)) {
    return { page: slug, serviceId: null };
  }
  return null;
}

function parseHash(hash) {
  const clean = (hash || '').replace(/^#/, '');
  if (!clean) return null;
  if (clean.startsWith('service-detail/')) {
    const serviceId = clean.slice('service-detail/'.length);
    return { page: 'service-detail', serviceId: serviceId || DEFAULT_SERVICE_ID };
  }
  if (VALID_PAGES.has(clean)) {
    return { page: clean, serviceId: null };
  }
  return null;
}

function buildPath(page, serviceId) {
  if (page === 'service-detail') {
    return `/services/${serviceId || DEFAULT_SERVICE_ID}`;
  }
  return page === 'home' ? '/' : `/${page}`;
}

function getInitialNav() {
  const fromPath = parsePathname(window.location.pathname);
  if (fromPath && (fromPath.page !== 'home' || !window.location.hash)) {
    return {
      page: fromPath.page,
      serviceId: fromPath.serviceId || DEFAULT_SERVICE_ID,
    };
  }
  const fromHash = parseHash(window.location.hash);
  if (fromHash) {
    return {
      page: fromHash.page,
      serviceId: fromHash.serviceId || DEFAULT_SERVICE_ID,
    };
  }
  if (fromPath) {
    return {
      page: fromPath.page,
      serviceId: fromPath.serviceId || DEFAULT_SERVICE_ID,
    };
  }
  try {
    const saved = sessionStorage.getItem(SESSION_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (parsed && VALID_PAGES.has(parsed.page)) {
        return {
          page: parsed.page,
          serviceId: parsed.serviceId || DEFAULT_SERVICE_ID,
        };
      }
    }
  } catch {
    // Ignore storage errors
  }
  return { page: 'home', serviceId: DEFAULT_SERVICE_ID };
}

export default function App() {
  const initial = getInitialNav();
  const [currentPage, setCurrentPageState] = useState(initial.page);
  const [selectedServiceId, setSelectedServiceIdState] = useState(initial.serviceId);
  const [introPhase, setIntroPhase] = useState(() => {
    if (typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      return 'done';
    }
    return 'visible';
  });
  const [routeTransitionId, setRouteTransitionId] = useState(0);

  const triggerRouteTransition = useCallback(() => {
    if (typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    setRouteTransitionId((id) => id + 1);
  }, []);

  useEffect(() => {
    if (!routeTransitionId) return undefined;
    const timer = setTimeout(() => setRouteTransitionId(0), 800);
    return () => clearTimeout(timer);
  }, [routeTransitionId]);

  useEffect(() => {
    if (introPhase === 'done') return undefined;
    const fadeTimer = setTimeout(() => setIntroPhase('fading'), 1150);
    const doneTimer = setTimeout(() => setIntroPhase('done'), 1900);
    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(doneTimer);
    };
  }, []);

  const pageRef = useRef(initial.page);
  const serviceIdRef = useRef(initial.serviceId);

  const saveSession = useCallback((page, serviceId) => {
    try {
      sessionStorage.setItem(SESSION_KEY, JSON.stringify({ page, serviceId }));
    } catch {
      // Ignore storage errors
    }
  }, []);

  // Sync initial URL/history entry and listen to browser Back/Forward buttons
  useEffect(() => {
    const initState = { page: pageRef.current, serviceId: serviceIdRef.current };
    window.history.replaceState(initState, '', buildPath(initState.page, initState.serviceId));
    saveSession(initState.page, initState.serviceId);

    const handlePopState = (event) => {
      const fromState = event.state && VALID_PAGES.has(event.state.page) ? event.state : null;
      const fromPath = parsePathname(window.location.pathname);

      const nextPage = fromState?.page || fromPath?.page || 'home';
      const nextServiceId =
        fromState?.serviceId || fromPath?.serviceId || serviceIdRef.current || DEFAULT_SERVICE_ID;

      pageRef.current = nextPage;
      serviceIdRef.current = nextServiceId;
      setCurrentPageState(nextPage);
      setSelectedServiceIdState(nextServiceId);
      saveSession(nextPage, nextServiceId);
      triggerRouteTransition();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [saveSession, triggerRouteTransition]);

  const setCurrentPage = useCallback(
    (nextPage) => {
      if (!VALID_PAGES.has(nextPage)) return;
      const nextServiceId = serviceIdRef.current;

      if (pageRef.current === nextPage && nextPage !== 'service-detail') {
        return;
      }

      const nextPath = buildPath(nextPage, nextServiceId);
      if (window.location.pathname !== nextPath) {
        window.history.pushState({ page: nextPage, serviceId: nextServiceId }, '', nextPath);
      }

      pageRef.current = nextPage;
      setCurrentPageState(nextPage);
      saveSession(nextPage, nextServiceId);
      triggerRouteTransition();
    },
    [saveSession, triggerRouteTransition]
  );

  const handleSelectService = useCallback(
    (nextServiceId) => {
      if (!nextServiceId) return;
      const changed = serviceIdRef.current !== nextServiceId;
      serviceIdRef.current = nextServiceId;
      setSelectedServiceIdState(nextServiceId);

      // If switching services while already on service-detail, push history so Back returns to previous service
      if (pageRef.current === 'service-detail' && changed) {
        const nextPath = buildPath('service-detail', nextServiceId);
        window.history.pushState({ page: 'service-detail', serviceId: nextServiceId }, '', nextPath);
        saveSession('service-detail', nextServiceId);
        triggerRouteTransition();
      }
    },
    [saveSession, triggerRouteTransition]
  );

  return (
    <div className="ca-ledger-bg font-body-md text-body-md text-on-surface antialiased min-h-screen">
      {/* Opening Site Transition Veil with Three.js 3D Prism & Orbital Rings */}
      {introPhase !== 'done' && (
        <div
          aria-hidden="true"
          className={`intro-veil fixed inset-0 z-[100] flex items-center justify-center ca-ledger-bg backdrop-blur-2xl pointer-events-none ${
            introPhase === 'fading' ? 'opacity-0 scale-[1.03]' : 'opacity-100 scale-100'
          }`}
        >
          <Suspense fallback={null}>
            <ThreeTransitionVeil fading={introPhase === 'fading'} />
          </Suspense>
          <div className="relative z-10 intro-logo-in glass-panel-strong rounded-3xl mx-4 px-6 py-6 sm:px-10 sm:py-8 flex flex-col items-center gap-3.5 text-center shadow-[0_28px_60px_-16px_rgba(0,37,76,0.2)]">
            <img
              src={logo}
              alt="Prashidhda & Associates Chartered Accountants Logo"
              className="h-12 sm:h-14 w-auto object-contain"
            />
            <div className="w-40 h-0.5 rounded-full bg-gradient-to-r from-secondary-container via-primary to-primary-container intro-line-sweep" />
            <span className="font-label-md text-xs text-on-surface-variant tracking-normal">
              Assurance • Advisory • Integrity
            </span>
          </div>
        </div>
      )}

      {/* 3D Ledger Double-Rule Folio Sweep on Page Transition */}
      {introPhase === 'done' && routeTransitionId > 0 && (
        <div
          key={`route-folio-${routeTransitionId}`}
          aria-hidden="true"
          className="fixed top-0 left-0 right-0 z-[60] pointer-events-none flex flex-col gap-[3px]"
        >
          <div className="ledger-rule-sweep h-[3px] w-full bg-gradient-to-r from-primary via-secondary-container to-primary shadow-[0_2px_12px_rgba(253,147,63,0.45)]" />
          <div className="ledger-rule-sweep h-[1px] w-full bg-primary/50" />
        </div>
      )}

      {/* Fixed navigation header */}
      <Header 
        currentPage={currentPage} 
        setCurrentPage={setCurrentPage} 
        onSelectService={handleSelectService}
        selectedServiceId={selectedServiceId}
      />

      {/* Main content — pt-24 offsets the floating glass header height */}
      <main className="w-full pt-24 min-h-[calc(100vh-20rem)] perspective-stage">
        <div
          key={`${currentPage}-${currentPage === 'service-detail' ? selectedServiceId : ''}`}
          className="page-enter flex flex-col w-full"
        >
          {currentPage === 'home' && (
            <>
              <Helmet>
                <title>Prashidhda &amp; Associates | Chartered Accountants in Kathmandu, Nepal</title>
                <meta
                  name="description"
                  content="Prashidhda & Associates is a Chartered Accountancy firm in Kathmandu, Nepal offering statutory audit, taxation, assurance, and financial advisory services."
                />
                <link rel="canonical" href="https://www.capna.com.np/" />
                <meta
                  property="og:title"
                  content="Prashidhda & Associates | Chartered Accountants in Kathmandu, Nepal"
                />
                <meta
                  property="og:description"
                  content="Prashidhda & Associates is a Chartered Accountancy firm in Kathmandu, Nepal offering statutory audit, taxation, assurance, and financial advisory services."
                />
                <meta property="og:url" content="https://www.capna.com.np/" />
              </Helmet>
              {/* 1. Hero */}
              <Hero setCurrentPage={setCurrentPage} />

              {/* 2. Latest News */}
              <LatestNews />

              {/* 3. About Us */}
              <AboutUs setCurrentPage={setCurrentPage} />

              {/* 4. Services (9 Practice Areas from Slide) */}
              <Services 
                setCurrentPage={setCurrentPage} 
                onSelectService={handleSelectService} 
              />

              {/* 5. CTA Banner */}
              <CTABanner setCurrentPage={setCurrentPage} />
            </>
          )}

          {currentPage === 'services' && (
            <>
              <Helmet>
                <title>Services | Prashidhda &amp; Associates Chartered Accountants, Kathmandu</title>
                <meta
                  name="description"
                  content="Explore our 9 practice areas at Prashidhda & Associates in Kathmandu: statutory and internal audit, investigation and due diligence, ERP advisory, IT audit, valuation, tax planning, NFRS, donor audits, and PFM."
                />
                <link rel="canonical" href="https://www.capna.com.np/services" />
                <meta
                  property="og:title"
                  content="Services | Prashidhda & Associates Chartered Accountants, Kathmandu"
                />
                <meta
                  property="og:description"
                  content="Explore our 9 practice areas at Prashidhda & Associates in Kathmandu: statutory and internal audit, investigation and due diligence, ERP advisory, IT audit, valuation, tax planning, NFRS, donor audits, and PFM."
                />
                <meta property="og:url" content="https://www.capna.com.np/services" />
              </Helmet>
              <Services 
                setCurrentPage={setCurrentPage} 
                onSelectService={handleSelectService} 
              />
            </>
          )}

          <Suspense fallback={null}>
            {currentPage === 'service-detail' && (
              <ServiceDetailPage 
                serviceId={selectedServiceId} 
                onSelectService={handleSelectService} 
                setCurrentPage={setCurrentPage} 
              />
            )}

            {currentPage === 'about' && (
              <AboutUsPage setCurrentPage={setCurrentPage} />
            )}

            {currentPage === 'team' && (
              <OurTeamPage setCurrentPage={setCurrentPage} />
            )}

            {currentPage === 'careers' && (
              <CareersPage setCurrentPage={setCurrentPage} />
            )}

            {currentPage === 'contact' && (
              <ContactUs />
            )}

            {currentPage === 'newsletter-admin' && (
              <NewsletterAdminPage />
            )}
          </Suspense>

        </div>
      </main>

      {/* Footer */}
      <Footer 
        setCurrentPage={setCurrentPage} 
        onSelectService={handleSelectService} 
      />
    </div>
  );
}
