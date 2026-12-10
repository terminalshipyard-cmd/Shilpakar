import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import type { LegalSection } from '@/data/pages';
import { DraftLegalBanner } from '@/components/ui/DraftLegalBanner';

interface LegalPageShellProps {
  eyebrow: string;
  title: string;
  intro: string;
  sections: LegalSection[];
}

export function LegalPageShell({
  eyebrow,
  title,
  intro,
  sections,
}: LegalPageShellProps) {
  return (
    <main
      id="main-content"
      className="relative z-10 flex-1 px-4 sm:px-8 py-8 sm:py-12 max-w-3xl flex flex-col gap-6"
    >
      <DraftLegalBanner />

      <div className="flex flex-col gap-2">
        <span className="font-label text-label-md uppercase tracking-widest text-primary">
          {eyebrow}
        </span>
        <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface">
          {title}
        </h1>
        <p className="font-body text-body-md sm:text-body-lg text-on-surface-muted text-pretty">
          {intro}
        </p>
      </div>

      <div className="flex flex-col gap-5 pt-2 border-t border-outline/40">
        {sections.map((section) => (
          <section key={section.heading} className="flex flex-col gap-1.5">
            <h2 className="font-title text-title-lg text-on-surface">
              {section.heading}
            </h2>
            <p className="font-body text-body-md text-on-surface-muted text-pretty">
              {section.body}
            </p>
          </section>
        ))}
      </div>

      <div className="pt-4">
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
