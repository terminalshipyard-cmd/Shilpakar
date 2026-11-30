import { servicesData } from '../data/servicesData';
import SocialLinks from './SocialLinks';

const quickLinks = [
  { label: 'About Us', page: 'about' },
  { label: 'Our Team', page: 'team' },
  { label: 'Open Positions', page: 'careers' },
  { label: 'Services', page: 'services' },
  { label: 'Contact Us', page: 'contact' },
];

export default function Footer({ setCurrentPage, onSelectService }) {
  const handleServiceClick = (e, serviceId) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    if (onSelectService) onSelectService(serviceId);
    if (setCurrentPage) {
      setCurrentPage('service-detail');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleQuickLinkClick = (e, page) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    if (setCurrentPage) {
      setCurrentPage(page);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };
  return (
    <footer className="w-full ca-ledger-dark text-on-primary border-t border-white/10">
      <div className="w-full max-w-[1380px] mx-auto px-margin-sm md:px-margin lg:px-margin-lg pt-space-xl pb-space-lg">
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-gutter-lg pb-space-xl">

          {/* Brand + Newsletter */}
          <div className="lg:col-span-4 flex flex-col gap-space-md">
            <div className="flex items-center gap-space-sm">
              <div className="w-10 h-10 rounded bg-primary-container flex items-center justify-center">
                <span className="material-symbols-outlined text-secondary-container text-[24px]">
                  account_balance
                </span>
              </div>
              <div>
                <span className="font-title-lg text-title-lg text-on-primary block leading-tight">
                  Prashidhda &amp; Associates
                </span>
                <span className="font-label-md text-label-md text-secondary-fixed-dim font-medium tracking-normal">
                  Chartered Accountants
                </span>
              </div>
            </div>
            <p className="font-body-md text-body-md text-on-primary-container max-w-sm">
              Consistent, Customized, and Qualitative Assurance &amp; Advisory Services in Nepal.
            </p>
            <div className="pt-1">
              <SocialLinks variant="dark" />
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 flex flex-col gap-space-sm">
            <span className="font-label-md text-label-md text-secondary-fixed-dim font-medium mb-space-xs block">
              Quick links
            </span>
            <ul className="flex flex-col gap-space-xs">
              {quickLinks.map(({ label, page }) => (
                <li key={label} className="list-none">
                  <a
                    className="font-body-sm text-body-sm text-on-primary-container hover:text-on-primary transition-colors cursor-pointer"
                    href={page === 'home' ? '/' : `/${page}`}
                    onClick={(e) => handleQuickLinkClick(e, page)}
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Practice Areas */}
          <div className="lg:col-span-3 flex flex-col gap-space-sm">
            <span className="font-label-md text-label-md text-secondary-fixed-dim font-medium mb-space-xs block">
              Practice areas
            </span>
            <ul className="flex flex-col gap-space-xs">
              {servicesData.slice(0, 6).map((service) => (
                <li key={service.id} className="list-none">
                  <a
                    className="font-body-sm text-body-sm text-on-primary-container hover:text-on-primary transition-colors cursor-pointer truncate block"
                    href={`/services/${service.id}`}
                    onClick={(e) => handleServiceClick(e, service.id)}
                  >
                    {service.title}
                  </a>
                </li>
              ))}
              <li className="list-none pt-1">
                <a
                  className="font-label-md text-xs text-secondary-container hover:underline cursor-pointer inline-flex items-center gap-1"
                  href="/services"
                  onClick={(e) => {
                    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                    e.preventDefault();
                    if (setCurrentPage) {
                      setCurrentPage('services');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }
                  }}
                >
                  <span>View All 9 Services</span>
                  <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Get in Touch */}
          <div className="lg:col-span-3 flex flex-col gap-space-sm">
            <span className="font-label-md text-label-md text-secondary-fixed-dim font-medium mb-space-xs block">
              Get in touch
            </span>
            <div className="flex flex-col gap-space-sm font-body-sm text-body-sm text-on-primary-container">
              <div className="flex items-start gap-space-xs">
                <span className="material-symbols-outlined text-[20px] text-secondary-container shrink-0 mt-0.5">
                  call
                </span>
                <div>
                  <span></span>
                  +977-01-5354068
                  <br />
                  <span></span>
                </div>
              </div>
              <div className="flex items-start gap-space-xs">
                <span className="material-symbols-outlined text-[20px] text-secondary-container shrink-0 mt-0.5">
                  mail
                </span>
                <a
                  href="mailto:info@capna.com.np"
                  className="hover:text-on-primary transition-colors"
                >
                  info@capna.com.np
                </a>
              </div>
              <div className="flex items-start gap-space-xs">
                <span className="material-symbols-outlined text-[20px] text-secondary-container shrink-0 mt-0.5">
                  schedule
                </span>
                <div>
                  <span>Sun – Fri: 10:00 AM – 6:00 PM</span>
                  <br />
                  <span>Sat: By Appointment</span>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-space-lg flex flex-col md:flex-row items-center justify-between gap-space-md font-body-sm text-body-sm text-on-primary-container border-t border-white/10">
          <p>© {new Date().getFullYear()} Prashidhda &amp; Associates. All Rights Reserved.</p>

        </div>

      </div>
    </footer>
  );
}
