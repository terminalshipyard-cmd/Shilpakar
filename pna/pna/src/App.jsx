import { useState } from 'react';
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

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedServiceId, setSelectedServiceId] = useState('statutory-internal-audit');

  return (
    <div className="ca-ledger-bg font-body-md text-body-md text-on-surface antialiased min-h-screen">
      {/* Fixed navigation header */}
      <Header 
        currentPage={currentPage} 
        setCurrentPage={setCurrentPage} 
        onSelectService={setSelectedServiceId}
        selectedServiceId={selectedServiceId}
      />

      {/* Main content — pt-24 offsets the floating glass header height */}
      <main className="w-full pt-24 min-h-[calc(100vh-20rem)]">
        <div className="flex flex-col w-full">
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
                onSelectService={setSelectedServiceId} 
              />

              {/* 5. CTA Banner */}
              <CTABanner setCurrentPage={setCurrentPage} />
            </>
          )}

          {currentPage === 'services' && (
            <Services 
              setCurrentPage={setCurrentPage} 
              onSelectService={setSelectedServiceId} 
            />
          )}

          {currentPage === 'service-detail' && (
            <ServiceDetailPage 
              serviceId={selectedServiceId} 
              onSelectService={setSelectedServiceId} 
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
        onSelectService={setSelectedServiceId} 
      />
    </div>
  );
}
