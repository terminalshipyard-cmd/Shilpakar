import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { FAQ_PAGE_DATA } from '@/data/pages';
import { DraftLegalBanner } from '@/components/ui/DraftLegalBanner';
import { Accordion } from '@/components/ui/Accordion';

export const metadata: Metadata = {
  title: `${FAQ_PAGE_DATA.title} — Shilpakar`,
  description: FAQ_PAGE_DATA.intro,
  openGraph: {
    title: `${FAQ_PAGE_DATA.title} — Shilpakar`,
    description: FAQ_PAGE_DATA.intro,
  },
};

export default function FaqPage() {
  return (
    <main
      id="main-content"
      className="relative z-10 flex-1 px-4 sm:px-8 py-8 sm:py-12 max-w-3xl flex flex-col gap-6"
    >
        <DraftLegalBanner />

        <div className="flex flex-col gap-2">
          <span className="font-label text-label-md uppercase tracking-widest text-primary">
            {FAQ_PAGE_DATA.eyebrow}
          </span>
          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface">
            {FAQ_PAGE_DATA.title}
          </h1>
          <p className="font-body text-body-md sm:text-body-lg text-on-surface-muted text-pretty">
            {FAQ_PAGE_DATA.intro}
          </p>
        </div>

        <Accordion
          items={FAQ_PAGE_DATA.items.map((item) => ({
            id: item.id,
            title: item.question,
            content: item.answer,
          }))}
        />

        <div className="pt-2">
          <Link
            href="/catalogue"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-sm border border-outline text-on-surface hover:bg-surface-container transition-colors duration-state-change font-label text-label-md uppercase tracking-wider"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Catalogue</span>
          </Link>
        </div>
      </main>
  );
}
