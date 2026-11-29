import { useState, useEffect, useRef, useCallback } from 'react';
import logo from './assets/logo.png';
import Header from './components/Header';
import Hero from './components/Hero';
import LatestNews from './components/LatestNews';
import AboutUs from './components/AboutUs';
import AboutUsPage from './components/AboutUsPage';
import OurTeamPage from './components/OurTeamPage';
import CareersPage from './components/CareersPage';
import Services from './components/Services';
import ServiceDetailPage from './components/ServiceDetailPage';
import CTABanner from './components/CTABanner';
import ContactUs from './components/ContactUs';
import Footer from './components/Footer';

const VALID_PAGES = new Set([
  'home',
  'services',
  'service-detail',
  'about',
  'team',
  'careers',
  'contact',
]);
const DEFAULT_SERVICE_ID = 'statutory-internal-audit';
const SESSION_KEY = 'pna_nav_state';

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

function buildHash(page, serviceId) {
  if (page === 'service-detail') {
    return `#service-detail/${serviceId || DEFAULT_SERVICE_ID}`;
  }
  return page === 'home' ? '#home' : `#${page}`;
}

function getInitialNav() {
  const fromHash = parseHash(window.location.hash);
  if (fromHash) {
    return {
      page: fromHash.page,
      serviceId: fromHash.serviceId || DEFAULT_SERVICE_ID,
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
    window.history.replaceState(initState, '', buildHash(initState.page, initState.serviceId));
    saveSession(initState.page, initState.serviceId);

    const handlePopState = (event) => {
      const fromState = event.state && VALID_PAGES.has(event.state.page) ? event.state : null;
      const fromHash = parseHash(window.location.hash);

      const nextPage = fromState?.page || fromHash?.page || 'home';
      const nextServiceId =
        fromState?.serviceId || fromHash?.serviceId || serviceIdRef.current || DEFAULT_SERVICE_ID;

      pageRef.current = nextPage;
      serviceIdRef.current = nextServiceId;
      setCurrentPageState(nextPage);
      setSelectedServiceIdState(nextServiceId);
      saveSession(nextPage, nextServiceId);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [saveSession]);

  const setCurrentPage = useCallback(
    (nextPage) => {
      if (!VALID_PAGES.has(nextPage)) return;
      const nextServiceId = serviceIdRef.current;

      if (pageRef.current === nextPage && nextPage !== 'service-detail') {
        return;
      }

      const nextHash = buildHash(nextPage, nextServiceId);
      if (window.location.hash !== nextHash) {
        window.history.pushState({ page: nextPage, serviceId: nextServiceId }, '', nextHash);
      }

      pageRef.current = nextPage;
      setCurrentPageState(nextPage);
      saveSession(nextPage, nextServiceId);
    },
    [saveSession]
  );

  const handleSelectService = useCallback(
    (nextServiceId) => {
      if (!nextServiceId) return;
      const changed = serviceIdRef.current !== nextServiceId;
      serviceIdRef.current = nextServiceId;
      setSelectedServiceIdState(nextServiceId);

      // If switching services while already on service-detail, push history so Back returns to previous service
      if (pageRef.current === 'service-detail' && changed) {
        const nextHash = buildHash('service-detail', nextServiceId);
        window.history.pushState({ page: 'service-detail', serviceId: nextServiceId }, '', nextHash);
        saveSession('service-detail', nextServiceId);
      }
    },
    [saveSession]
  );

  return (
    <div className="ca-ledger-bg font-body-md text-body-md text-on-surface antialiased min-h-screen">
      {/* Opening Site Transition Veil */}
      {introPhase !== 'done' && (
        <div
          aria-hidden="true"
          className={`intro-veil fixed inset-0 z-[100] flex items-center justify-center ca-ledger-bg backdrop-blur-2xl pointer-events-none ${
            introPhase === 'fading' ? 'opacity-0 scale-[1.03]' : 'opacity-100 scale-100'
          }`}
        >
          <div className="intro-logo-in glass-panel-strong rounded-3xl px-10 py-8 flex flex-col items-center gap-3.5 text-center shadow-[0_28px_60px_-16px_rgba(0,37,76,0.2)]">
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

      {/* Fixed navigation header */}
      <Header 
        currentPage={currentPage} 
        setCurrentPage={setCurrentPage} 
        onSelectService={handleSelectService}
        selectedServiceId={selectedServiceId}
      />

      {/* Main content — pt-24 offsets the floating glass header height */}
      <main className="w-full pt-24 min-h-[calc(100vh-20rem)]">
        <div
          key={`${currentPage}-${currentPage === 'service-detail' ? selectedServiceId : ''}`}
          className="page-enter flex flex-col w-full"
        >
          {currentPage === 'home' && (
            <>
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
            <Services 
              setCurrentPage={setCurrentPage} 
              onSelectService={handleSelectService} 
            />
          )}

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
