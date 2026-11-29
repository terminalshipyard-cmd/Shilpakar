import { useState } from 'react';
import logo from '../assets/logo.png';
import { servicesData } from '../data/servicesData';
import ThreeButton from './ThreeButton';

const aboutDropdown = [
  'Firm Profile',
  'Our Team',
  'Open Positions',
];

export default function Header({ currentPage = 'home', setCurrentPage, onSelectService, selectedServiceId }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);

  const handleNavClick = (e, page) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    if (setCurrentPage) setCurrentPage(page);
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleServiceSelect = (e, serviceId) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    if (onSelectService) onSelectService(serviceId);
    if (setCurrentPage) setCurrentPage('service-detail');
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const isServicesActive = currentPage === 'services' || currentPage === 'service-detail';
  const isAboutActive = currentPage === 'about' || currentPage === 'team' || currentPage === 'careers';

  return (
    <header className="fixed top-0 left-0 right-0 w-full z-50 px-3 sm:px-6 pt-2.5 pointer-events-none">
      {/* 3D Frosted Glass Floating Bar */}
      <div className="pointer-events-auto h-[68px] w-full max-w-[1380px] mx-auto px-4 sm:px-6 rounded-2xl bg-white/70 backdrop-blur-2xl backdrop-saturate-150 border border-white/80 shadow-[0_14px_34px_-10px_rgba(0,37,76,0.14),0_2px_0_0_rgba(0,37,76,0.06),inset_0_1px_0_0_rgba(255,255,255,0.95)] flex items-center justify-between gap-gutter">
        {/* Logo */}
        <div className="flex items-center gap-space-md shrink-0">
          <a
            className="flex items-center rounded-xl px-1.5 py-1 hover:bg-white/60 transition-colors"
            href="/"
            onClick={(e) => handleNavClick(e, 'home')}
          >
            <img
              alt="Prashidhda & Associates Chartered Accountants Logo"
              className="h-10 w-auto object-contain"
              src={logo}
            />
          </a>
        </div>

        {/* Desktop Nav — Recessed 3D Glass Track */}
        <nav
          aria-label="Primary"
          className="hidden lg:flex items-center gap-1 p-1 rounded-xl bg-primary/[0.045] border border-primary/[0.07] shadow-[inset_0_1px_2px_rgba(0,37,76,0.06)]"
        >
          <a
            aria-current={currentPage === 'home' ? 'page' : undefined}
            className={`px-4 py-1.5 rounded-lg font-title-md text-sm transition-[background-color,color,box-shadow] ${currentPage === 'home'
                ? 'bg-white/95 text-primary font-semibold shadow-[0_2px_8px_-2px_rgba(0,37,76,0.14),inset_0_1px_0_#ffffff]'
                : 'text-on-surface-variant hover:text-primary hover:bg-white/50'
              }`}
            href="/"
            onClick={(e) => handleNavClick(e, 'home')}
          >
            Home
          </a>

          {/* Services Dropdown */}
          <div className="relative group">
            <a
              aria-current={isServicesActive ? 'page' : undefined}
              className={`inline-flex items-center gap-1 px-4 py-1.5 rounded-lg font-title-md text-sm transition-[background-color,color,box-shadow] cursor-pointer ${isServicesActive
                  ? 'bg-white/95 text-primary font-semibold shadow-[0_2px_8px_-2px_rgba(0,37,76,0.14),inset_0_1px_0_#ffffff]'
                  : 'text-on-surface-variant hover:text-primary hover:bg-white/50'
                }`}
              href="/services"
              onClick={(e) => handleNavClick(e, 'services')}
            >
              <span>Services</span>
              <span className="material-symbols-outlined text-[18px] text-outline group-hover:text-primary transition-transform duration-200 group-hover:rotate-180">
                expand_more
              </span>
            </a>

            {/* 9 Services 3D Glass Mega-dropdown */}
            <div className="absolute left-1/2 -translate-x-1/2 top-full pt-3 hidden group-hover:block w-[430px] z-50 perspective-stage">
              <div className="glass-panel-strong p-2.5 rounded-2xl flex flex-col shadow-[0_24px_48px_-12px_rgba(0,37,76,0.22),inset_0_1px_0_rgba(255,255,255,0.95)]">
                <div className="px-3 py-2 border-b border-primary/10 flex items-center justify-between">
                  <span className="font-label-md text-xs text-secondary font-medium">
                    Our practice areas
                  </span>
                  <a
                    href="/services"
                    onClick={(e) => handleNavClick(e, 'services')}
                    className="font-label-md text-xs text-primary hover:underline font-medium"
                  >
                    View all
                  </a>
                </div>

                <div className="max-h-[380px] overflow-y-auto py-1.5 space-y-0.5">
                  {servicesData.map((s) => {
                    const isActive = currentPage === 'service-detail' && selectedServiceId === s.id;
                    return (
                      <a
                        key={s.id}
                        href={`/services/${s.id}`}
                        onClick={(e) => handleServiceSelect(e, s.id)}
                        className={`px-3 py-2 text-sm rounded-xl flex items-center gap-2.5 transition-[background-color,color,transform] ${isActive
                            ? 'bg-white/95 text-primary font-semibold shadow-sm border border-primary/10'
                            : 'text-on-surface-variant hover:bg-white/75 hover:text-primary hover:translate-x-0.5'
                          }`}
                      >
                        <span className="w-7 h-7 rounded-lg bg-primary/[0.06] flex items-center justify-center shrink-0">
                          <span className="material-symbols-outlined text-[16px] text-secondary">
                            {s.icon}
                          </span>
                        </span>
                        <span className="truncate">{s.title}</span>
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* About Us Dropdown */}
          <div className="relative group">
            <a
              aria-current={isAboutActive ? 'page' : undefined}
              className={`inline-flex items-center gap-1 px-4 py-1.5 rounded-lg font-title-md text-sm transition-[background-color,color,box-shadow] cursor-pointer ${isAboutActive
                  ? 'bg-white/95 text-primary font-semibold shadow-[0_2px_8px_-2px_rgba(0,37,76,0.14),inset_0_1px_0_#ffffff]'
                  : 'text-on-surface-variant hover:text-primary hover:bg-white/50'
                }`}
              href="/about"
              onClick={(e) => handleNavClick(e, 'about')}
            >
              <span>About Us</span>
              <span className="material-symbols-outlined text-[18px] text-outline group-hover:text-primary transition-transform duration-200 group-hover:rotate-180">
                expand_more
              </span>
            </a>
            <div className="absolute left-0 top-full pt-3 hidden group-hover:block w-56 z-50 perspective-stage">
              <div className="glass-panel-strong p-2 rounded-2xl flex flex-col gap-0.5 shadow-[0_20px_40px_-10px_rgba(0,37,76,0.20),inset_0_1px_0_rgba(255,255,255,0.95)]">
                {aboutDropdown.map((item) => {
                  const isItemActive =
                    (item === 'Firm Profile' && currentPage === 'about') ||
                    (item === 'Our Team' && currentPage === 'team') ||
                    (item === 'Open Positions' && currentPage === 'careers');
                  const itemHref =
                    item === 'Firm Profile'
                      ? '/about'
                      : item === 'Our Team'
                        ? '/team'
                        : '/careers';
                  return (
                    <a
                      key={item}
                      href={itemHref}
                      onClick={(e) => {
                        if (item === 'Firm Profile') handleNavClick(e, 'about');
                        else if (item === 'Our Team') handleNavClick(e, 'team');
                        else if (item === 'Open Positions') handleNavClick(e, 'careers');
                      }}
                      className={`px-3 py-2 font-body-sm text-sm rounded-xl transition-[background-color,color] ${isItemActive
                          ? 'bg-white/95 text-primary font-semibold shadow-sm'
                          : 'text-on-surface-variant hover:bg-white/75 hover:text-primary'
                        }`}
                    >
                      {item}
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2.5 shrink-0">
          <ThreeButton
            variant="primary"
            className="hidden sm:inline-flex items-center gap-2 bg-secondary-container text-on-primary font-title-md text-sm font-semibold px-4 py-2.5 rounded-xl btn-3d-primary hover:bg-secondary cursor-pointer"
            href="/contact"
            onClick={(e) => handleNavClick(e, 'contact')}
          >
            <span className="leading-none">Contact Us</span>
            <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
          </ThreeButton>

          {/* Mobile menu button */}
          <button
            className="lg:hidden w-10 h-10 rounded-xl bg-white/60 border border-primary/10 shadow-[inset_0_1px_0_#fff] flex items-center justify-center text-primary hover:bg-white transition-colors cursor-pointer"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle mobile menu"
            type="button"
          >
            <span className="material-symbols-outlined text-[22px]">
              {mobileOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Floating Glass Drawer */}
      {mobileOpen && (
        <div className="pointer-events-auto lg:hidden max-w-[1380px] mx-auto mt-2 rounded-2xl bg-white/95 backdrop-blur-2xl border border-primary/10 px-4 py-3.5 flex flex-col gap-1 max-h-[80vh] overflow-y-auto shadow-[0_24px_48px_-12px_rgba(0,37,76,0.24)]">
          <a
            href="/"
            className={`px-3.5 py-2.5 rounded-xl font-body-md text-[15px] transition-colors ${currentPage === 'home' ? 'bg-primary/8 text-primary font-semibold' : 'text-primary/85 font-medium hover:bg-primary/5'
              }`}
            onClick={(e) => handleNavClick(e, 'home')}
          >
            Home
          </a>

          {/* Mobile Services Accordion */}
          <div className="py-1">
            <button
              onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
              className="w-full px-3.5 py-2.5 rounded-xl flex items-center justify-between font-body-md text-[15px] text-primary/85 font-medium hover:bg-primary/5 transition-colors cursor-pointer"
              type="button"
            >
              <span className={isServicesActive ? 'text-primary font-semibold' : ''}>
                Services (9 Practice Areas)
              </span>
              <span className={`material-symbols-outlined text-[20px] text-primary transition-transform ${mobileServicesOpen ? 'rotate-180' : ''}`}>
                expand_more
              </span>
            </button>
            {mobileServicesOpen && (
              <div className="mt-1.5 p-2 rounded-xl bg-surface-container-low/90 border border-primary/10 flex flex-col gap-1">
                <a
                  href="/services"
                  onClick={(e) => handleNavClick(e, 'services')}
                  className="px-3 py-2 text-sm text-secondary font-semibold rounded-lg hover:bg-white transition-colors"
                >
                  View all services
                </a>
                {servicesData.map((s) => {
                  const isActive = currentPage === 'service-detail' && selectedServiceId === s.id;
                  return (
                    <a
                      key={s.id}
                      href={`/services/${s.id}`}
                      onClick={(e) => handleServiceSelect(e, s.id)}
                      className={`px-3 py-2 text-sm leading-snug rounded-lg flex items-center gap-2.5 transition-colors ${isActive
                          ? 'bg-white text-primary font-semibold shadow-sm'
                          : 'text-primary/90 font-medium hover:bg-white/80 hover:text-primary'
                        }`}
                    >
                      <span className="w-7 h-7 rounded-lg bg-white border border-primary/10 flex items-center justify-center shrink-0">
                        <span className="material-symbols-outlined text-[16px] text-secondary">{s.icon}</span>
                      </span>
                      <span>{s.title}</span>
                    </a>
                  );
                })}
              </div>
            )}
          </div>

          <a
            href="/about"
            className={`px-3.5 py-2.5 rounded-xl font-body-md text-[15px] transition-colors ${currentPage === 'about' ? 'bg-primary/8 text-primary font-semibold' : 'text-primary/85 font-medium hover:bg-primary/5'
              }`}
            onClick={(e) => handleNavClick(e, 'about')}
          >
            About Us (Firm Profile)
          </a>

          <a
            href="/team"
            className={`px-3.5 py-2.5 rounded-xl font-body-md text-[15px] transition-colors ${currentPage === 'team' ? 'bg-primary/8 text-primary font-semibold' : 'text-primary/85 font-medium hover:bg-primary/5'
              }`}
            onClick={(e) => handleNavClick(e, 'team')}
          >
            Our Team
          </a>

          <a
            href="/careers"
            className={`px-3.5 py-2.5 rounded-xl font-body-md text-[15px] transition-colors ${currentPage === 'careers' ? 'bg-primary/8 text-primary font-semibold' : 'text-primary/85 font-medium hover:bg-primary/5'
              }`}
            onClick={(e) => handleNavClick(e, 'careers')}
          >
            Open Positions
          </a>

          <a
            href="/contact"
            className={`px-3.5 py-2.5 rounded-xl font-body-md text-[15px] transition-colors ${currentPage === 'contact' ? 'bg-primary/8 text-primary font-semibold' : 'text-primary/85 font-medium hover:bg-primary/5'
              }`}
            onClick={(e) => handleNavClick(e, 'contact')}
          >
            Contact Us
          </a>
        </div>
      )}
    </header>
  );
}
