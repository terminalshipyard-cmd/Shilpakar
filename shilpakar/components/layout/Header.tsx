'use client';

import { useCallback, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS, FOOTER_COPY } from '@/data/site';
import { useFocusTrap } from '@/lib/useFocusTrap';

export function Header() {
  const pathname = usePathname();
  const [drawerOpen, setDrawerOpen] = useState(false);

  const closeDrawer = useCallback(() => {
    setDrawerOpen(false);
  }, []);

  const drawerRef = useFocusTrap(drawerOpen, closeDrawer);

  return (
    <>
      <header className="relative z-20 w-full border-b border-outline/40 grid grid-cols-12 items-center">
        {/* Left: Geometric Shilpakar Logo Mark */}
        <div className="col-span-8 md:col-span-3 px-4 sm:px-8 py-4 flex items-center">
          <Link
            href="/"
            className="inline-flex items-center gap-3 rounded-xs focus-visible:outline-primary"
          >
            <svg
              width="26"
              height="26"
              viewBox="0 0 28 28"
              fill="none"
              aria-hidden="true"
            >
              <rect
                x="2"
                y="2"
                width="24"
                height="24"
                stroke="#B08D57"
                strokeWidth="1.25"
              />
              <polygon
                points="14,5 23,14 14,23 5,14"
                stroke="#A8492E"
                strokeWidth="1.25"
              />
              <circle cx="14" cy="14" r="2.2" fill="#2B2927" />
            </svg>
            <span className="font-label text-label-lg tracking-widest text-on-surface uppercase">
              Shilpakar
            </span>
          </Link>
        </div>

        {/* Center: Desktop Nav Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex md:col-span-7 items-center justify-center gap-6 lg:gap-10"
        >
          {NAV_ITEMS.map((item, idx) => {
            const baseHref = item.href.split('#')[0];
            const isHashOnly = item.href.includes('#');
            const isActive = isHashOnly
              ? false
              : pathname === baseHref ||
                (baseHref !== '/' && pathname.startsWith(`${baseHref}/`)) ||
                (pathname === '/' && idx === 0);

            return (
              <Link
                key={item.label}
                href={item.href}
                className={
                  isActive
                    ? 'font-label text-label-lg uppercase tracking-widest text-on-surface border-b border-primary pb-0.5 transition-colors duration-state-change hover:text-primary'
                    : 'font-label text-label-md uppercase tracking-widest text-on-surface-muted hover:text-primary transition-colors duration-state-change'
                }
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Far Right: Square Menu Block */}
        <div className="col-span-4 md:col-span-2 flex justify-end">
          <button
            type="button"
            aria-label="Open navigation menu"
            aria-expanded={drawerOpen}
            aria-controls="site-nav-drawer"
            onClick={() => setDrawerOpen(true)}
            className="w-14 h-14 sm:w-16 sm:h-16 bg-surface-container-high border-l border-outline/40 flex items-center justify-center text-on-surface hover:bg-primary hover:text-on-primary transition-colors duration-state-change"
          >
            <Menu className="w-[22px] h-[22px]" aria-hidden="true" />
          </button>
        </div>
      </header>

      {/* Accessible Slide-Over Navigation Drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div
            className="fixed inset-0 bg-charcoal/40 backdrop-blur-[1px]"
            aria-hidden="true"
            onClick={closeDrawer}
          />
          <div
            ref={drawerRef}
            id="site-nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            tabIndex={-1}
            className="relative z-10 w-full max-w-xs bg-surface-container-low border-l border-outline/50 h-full p-6 flex flex-col justify-between shadow-xl"
          >
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-outline/40">
                <span className="font-label text-label-lg tracking-widest uppercase text-on-surface">
                  Shilpakar
                </span>
                <button
                  type="button"
                  aria-label="Close navigation menu"
                  onClick={closeDrawer}
                  className="w-10 h-10 rounded-xs border border-outline/50 flex items-center justify-center text-on-surface hover:bg-primary hover:text-on-primary transition-colors duration-state-change"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>

              <nav aria-label="Drawer navigation" className="mt-6 flex flex-col gap-4">
                <Link
                  href="/"
                  onClick={closeDrawer}
                  className="font-display text-headline-md text-on-surface hover:text-primary transition-colors duration-state-change py-1"
                >
                  Showroom Home
                </Link>
                {NAV_ITEMS.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={closeDrawer}
                    className="font-display text-headline-md text-on-surface hover:text-primary transition-colors duration-state-change py-1"
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
            </div>

            <div className="pt-6 border-t border-outline/40">
              <p className="font-body text-body-sm text-on-surface-muted">
                {FOOTER_COPY.sampleNote}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
