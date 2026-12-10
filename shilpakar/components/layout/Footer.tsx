'use client';

import { useCallback, useState } from 'react';
import { X } from 'lucide-react';
import { FOOTER_COPY } from '@/data/site';
import { useFocusTrap } from '@/lib/useFocusTrap';

export function Footer() {
  const [updatesOpen, setUpdatesOpen] = useState(false);

  const closeUpdates = useCallback(() => {
    setUpdatesOpen(false);
  }, []);

  const modalRef = useFocusTrap(updatesOpen, closeUpdates);

  return (
    <>
      <footer className="relative z-20 w-full bg-surface-container border-t border-outline/50 px-4 sm:px-8 py-3.5 grid grid-cols-12 items-center gap-3 sm:gap-4">
        {/* Left: Social Icons & Sample Note */}
        <div className="col-span-12 lg:col-span-4 flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-4">
            <a
              href={FOOTER_COPY.socialLinks[0].href}
              aria-label={FOOTER_COPY.socialLinks[0].label}
              className="text-on-surface-muted hover:text-primary transition-colors duration-state-change"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                aria-hidden="true"
              >
                <rect x="2" y="2" width="20" height="20" rx="5" />
                <circle cx="12" cy="12" r="4.5" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
              </svg>
            </a>
            <a
              href={FOOTER_COPY.socialLinks[1].href}
              aria-label={FOOTER_COPY.socialLinks[1].label}
              className="text-on-surface-muted hover:text-primary transition-colors duration-state-change"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                aria-hidden="true"
              >
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
              </svg>
            </a>
          </div>
          <span className="font-body text-body-sm text-on-surface-muted">
            {FOOTER_COPY.sampleNote}
          </span>
        </div>

        {/* Middle: Workshop Updates Ticker (pauses on hover & focus; static under prefers-reduced-motion) */}
        <div
          className="ticker-container col-span-12 lg:col-span-6 overflow-hidden border-y lg:border-y-0 lg:border-x border-outline/40 py-1.5 lg:py-0 lg:px-4 rounded-xs"
          tabIndex={0}
          role="region"
          aria-label="Workshop sample updates ticker. Hover or focus to pause."
        >
          <div className="animate-ticker gap-10 whitespace-nowrap">
            {FOOTER_COPY.tickerItems.map((item, index) => (
              <div key={item.id} className="inline-flex items-center gap-10">
                <span
                  className={
                    item.emphasis
                      ? 'font-body text-body-sm text-on-surface'
                      : 'font-body text-body-sm text-on-surface-muted'
                  }
                >
                  {item.text}
                </span>
                {index < FOOTER_COPY.tickerItems.length - 1 && (
                  <span className="text-outline" aria-hidden="true">
                    ·
                  </span>
                )}
              </div>
            ))}

            {/* Duplicated segment for seamless loop; hidden from screen readers and disabled under reduced motion */}
            <div
              className="ticker-duplicate inline-flex items-center gap-10"
              aria-hidden="true"
            >
              <span className="text-outline">·</span>
              {FOOTER_COPY.tickerItems.map((item, index) => (
                <div key={`${item.id}-dup`} className="inline-flex items-center gap-10">
                  <span
                    className={
                      item.emphasis
                        ? 'font-body text-body-sm text-on-surface'
                        : 'font-body text-body-sm text-on-surface-muted'
                    }
                  >
                    {item.text}
                  </span>
                  {index < FOOTER_COPY.tickerItems.length - 1 && (
                    <span className="text-outline">·</span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: ALL UPDATES Button */}
        <div className="col-span-12 lg:col-span-2 flex justify-start lg:justify-end">
          <button
            type="button"
            onClick={() => setUpdatesOpen(true)}
            aria-haspopup="dialog"
            className="px-4 py-1.5 rounded-xs border border-outline text-on-surface hover:bg-surface-container-high transition-colors duration-state-change font-label text-label-md uppercase tracking-widest"
          >
            {FOOTER_COPY.allUpdatesLabel}
          </button>
        </div>
      </footer>

      {/* Accessible Updates Modal */}
      {updatesOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-charcoal/40 backdrop-blur-[1px]"
            aria-hidden="true"
            onClick={closeUpdates}
          />
          <div
            ref={modalRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="updates-modal-title"
            tabIndex={-1}
            className="relative z-10 w-full max-w-lg bg-surface-container-low border border-outline/60 rounded-md p-6 shadow-xl"
          >
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-outline/40">
              <div>
                <h2
                  id="updates-modal-title"
                  className="font-display text-headline-md text-on-surface"
                >
                  {FOOTER_COPY.updatesModalTitle}
                </h2>
                <p className="font-body text-body-sm text-on-surface-muted mt-1">
                  {FOOTER_COPY.updatesModalDescription}
                </p>
              </div>
              <button
                type="button"
                aria-label="Close updates dialog"
                onClick={closeUpdates}
                className="w-9 h-9 rounded-xs border border-outline/50 flex items-center justify-center text-on-surface hover:bg-primary hover:text-on-primary transition-colors duration-state-change shrink-0"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <ul className="mt-4 divide-y divide-outline/30">
              {FOOTER_COPY.tickerItems.map((item) => (
                <li
                  key={item.id}
                  className="py-3 font-body text-body-md text-on-surface"
                >
                  {item.text}
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </>
  );
}
