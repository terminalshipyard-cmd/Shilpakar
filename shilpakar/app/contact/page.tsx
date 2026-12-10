import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { CONTACT_PAGE_DATA } from '@/data/pages';
import { DraftLegalBanner } from '@/components/ui/DraftLegalBanner';

export const metadata: Metadata = {
  title: `${CONTACT_PAGE_DATA.title} — Shilpakar`,
  description: CONTACT_PAGE_DATA.intro,
  openGraph: {
    title: `${CONTACT_PAGE_DATA.title} — Shilpakar`,
    description: CONTACT_PAGE_DATA.intro,
  },
};

export default function ContactPage() {
  return (
    <main
      id="main-content"
      className="relative z-10 flex-1 px-4 sm:px-8 py-8 sm:py-12 max-w-4xl flex flex-col gap-6"
    >
        <DraftLegalBanner />

        <div className="flex flex-col gap-2">
          <span className="font-label text-label-md uppercase tracking-widest text-primary">
            {CONTACT_PAGE_DATA.eyebrow}
          </span>
          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface">
            {CONTACT_PAGE_DATA.title}
          </h1>
          <p className="font-body text-body-md sm:text-body-lg text-on-surface-muted max-w-2xl text-pretty">
            {CONTACT_PAGE_DATA.intro}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-2">
          {CONTACT_PAGE_DATA.channels.map((channel) => (
            <div
              key={channel.label}
              className="rounded-sm border border-outline/40 bg-surface-container-low p-5 flex flex-col justify-between gap-4"
            >
              <div className="flex flex-col gap-1.5">
                <h2 className="font-title text-title-lg text-on-surface">
                  {channel.label}
                </h2>
                <p className="font-body text-body-sm text-on-surface-muted">
                  {channel.value}
                </p>
              </div>
              <Link
                href={channel.href}
                className="inline-flex items-center gap-1.5 font-label text-label-md uppercase tracking-wider text-primary hover:underline"
              >
                <span>{channel.cta}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          ))}
        </div>
      </main>
  );
}
