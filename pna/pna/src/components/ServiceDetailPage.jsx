import React from 'react';
import { servicesData } from '../data/servicesData';

export default function ServiceDetailPage({ serviceId, onSelectService, setCurrentPage }) {
  // Find current service or default to first
  const service = servicesData.find((s) => s.id === serviceId) || servicesData[0];

  const handleContactClick = (e) => {
    e.preventDefault();
    if (setCurrentPage) {
      setCurrentPage('contact');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleServiceSwitch = (id) => {
    if (onSelectService) {
      onSelectService(id);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="w-full">
      {/* ── Hero Banner ── */}
      <section className="relative w-full ca-ledger-dark text-on-primary py-16 lg:py-24 overflow-hidden">

        <div className="relative w-full max-w-[1380px] mx-auto px-margin-sm md:px-margin lg:px-margin-lg">
          
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-xs font-label-md text-on-primary-container/80 mb-space-md">
            <button 
              onClick={() => setCurrentPage && setCurrentPage('home')}
              className="hover:text-on-primary transition-colors cursor-pointer"
            >
              Home
            </button>
            <span>/</span>
            <button 
              onClick={() => setCurrentPage && setCurrentPage('services')}
              className="hover:text-on-primary transition-colors cursor-pointer"
            >
              Services
            </button>
            <span>/</span>
            <span className="text-secondary-container font-semibold truncate max-w-[200px] sm:max-w-none">
              {service.title}
            </span>
          </nav>

          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-space-lg">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-space-md py-1 rounded-full bg-white/10 border border-white/15 text-secondary-fixed-dim font-label-md text-xs font-medium mb-space-sm">
                <span className="material-symbols-outlined text-[18px] text-secondary-container">{service.icon}</span>
                <span>Specialized practice area</span>
              </div>
              <h1 className="font-display-lg text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-tight text-white mb-space-sm">
                {service.title}
              </h1>
              <p className="font-body-lg text-body-lg text-on-primary-container max-w-2xl leading-relaxed">
                {service.tagline}
              </p>
            </div>

            {/* Quick Action in Hero */}
            <div className="shrink-0 flex flex-col sm:flex-row gap-space-sm">
              <a
                href="#consultation"
                onClick={handleContactClick}
                className="inline-flex items-center gap-space-xs px-space-xl py-3.5 rounded-xl bg-secondary-container text-on-primary font-title-md text-title-md btn-3d-primary hover:bg-secondary cursor-pointer"
              >
                <span>Request Consultation</span>
                <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
              </a>
            </div>
          </div>

        </div>
      </section>

      {/* ── Main Content & Sidebar Grid ── */}
      <section className="w-full py-space-xl lg:py-24">
        <div className="w-full max-w-[1380px] mx-auto px-margin-sm md:px-margin lg:px-margin-lg">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
            
            {/* ── Left: Service Detail (8 cols) ── */}
            <div className="lg:col-span-8 flex flex-col gap-space-xl">
              
              {/* Practice Overview */}
              <div>
                <div className="flex items-center gap-space-xs text-secondary font-label-md text-label-md uppercase tracking-widest font-semibold mb-2">
                  <span className="w-8 h-0.5 bg-secondary-container"></span>
                  <span>Practice Overview</span>
                </div>
                <h2 className="font-headline-xl text-2xl sm:text-3xl lg:text-4xl text-primary font-bold tracking-tight mb-space-md">
                  Delivering Depth, Compliance &amp; Strategic Clarity
                </h2>
                <p className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
                  {service.overview}
                </p>
              </div>

              {/* Key Deliverables & Solutions */}
              <div>
                <h3 className="font-headline-sm text-xl lg:text-2xl text-primary font-bold mb-space-md flex items-center gap-2">
                  <span className="material-symbols-outlined text-secondary text-[26px]">checklist</span>
                  <span>Key Solutions &amp; Deliverables</span>
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-md">
                  {service.deliverables.map((item, idx) => (
                    <div
                      key={idx}
                      className="p-space-lg rounded-2xl glass-panel card-3d-tilt hover:border-secondary-container/50 flex flex-col justify-between"
                    >
                      <div>
                        <div className="w-10 h-10 rounded-xl bg-secondary-container/20 text-secondary flex items-center justify-center font-bold font-title-md mb-space-sm">
                          0{idx + 1}
                        </div>
                        <h4 className="font-title-md text-lg text-primary font-bold mb-space-xs">
                          {item.title}
                        </h4>
                        <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              {/* Target Industries */}
              <div>
                <h3 className="font-headline-sm text-xl text-primary font-bold mb-space-sm flex items-center gap-2">
                  <span className="material-symbols-outlined text-secondary text-[24px]">domain</span>
                  <span>Sectors &amp; Industries We Serve</span>
                </h3>
                <div className="flex flex-wrap gap-2">
                  {service.targetIndustries.map((industry, idx) => (
                    <span
                      key={idx}
                      className="px-space-md py-2 rounded-xl bg-surface-container-high text-primary font-label-md text-xs font-semibold tracking-wide border border-outline-variant/30"
                    >
                      {industry}
                    </span>
                  ))}
                </div>
              </div>

            </div>

            {}
            <div className="lg:col-span-4 flex flex-col gap-space-lg sticky top-24">
              
              {/* All Practice Areas Quick Nav */}
              <div className="rounded-2xl glass-panel-strong p-space-lg">
                <h3 className="font-headline-sm text-lg text-primary font-bold mb-space-sm pb-space-xs border-b border-outline-variant/20 flex items-center justify-between">
                  <span>Our Practice Areas</span>
                  <span className="font-label-md text-xs text-secondary font-bold">9 Services</span>
                </h3>
                <div className="flex flex-col gap-1 mt-space-sm">
                  {servicesData.map((s) => {
                    const isActive = s.id === service.id;
                    return (
                      <button
                        key={s.id}
                        onClick={() => handleServiceSwitch(s.id)}
                        className={`text-left px-space-md py-2.5 rounded-xl font-body-sm text-sm transition-all flex items-center justify-between group cursor-pointer ${
                          isActive
                            ? 'bg-primary text-on-primary font-semibold shadow-sm'
                            : 'text-on-surface-variant hover:bg-surface-container hover:text-primary'
                        }`}
                      >
                        <div className="flex items-center gap-2 truncate pr-2">
                          <span className={`material-symbols-outlined text-[18px] shrink-0 ${isActive ? 'text-secondary-container' : 'text-outline group-hover:text-primary'}`}>
                            {s.icon}
                          </span>
                          <span className="truncate">{s.title}</span>
                        </div>
                        <span className={`material-symbols-outlined text-[16px] shrink-0 transition-transform group-hover:translate-x-0.5 ${isActive ? 'text-on-primary' : 'text-outline-variant'}`}>
                          chevron_right
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Direct Partner Consultation Card */}
              <div className="rounded-2xl ca-ledger-dark text-on-primary p-space-xl shadow-lg relative overflow-hidden border border-white/15">
                <span className="material-symbols-outlined text-secondary-container text-[36px] mb-space-sm">
                  support_agent
                </span>
                <h4 className="font-headline-sm text-xl font-bold mb-space-xs text-white">
                  Need Expert Guidance?
                </h4>
                <p className="font-body-sm text-body-sm text-on-primary-container mb-space-md leading-relaxed">
                  Connect directly with our Principal and Directors for tailored advisory on <span className="text-secondary-container font-semibold">{service.title}</span>.
                </p>
                <a
                  href="#contact-us"
                  onClick={handleContactClick}
                  className="w-full inline-flex items-center justify-center gap-space-xs px-space-lg py-3 rounded-xl bg-secondary-container text-on-primary font-title-md text-body-md btn-3d-primary hover:bg-secondary cursor-pointer"
                >
                  <span>Book Consultation</span>
                  <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                </a>
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}

