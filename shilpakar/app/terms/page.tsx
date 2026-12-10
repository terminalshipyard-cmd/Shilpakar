import type { Metadata } from 'next';
import { TERMS_PAGE_DATA } from '@/data/pages';
import { LegalPageShell } from '@/components/ui/LegalPageShell';

export const metadata: Metadata = {
  title: `${TERMS_PAGE_DATA.title} — Shilpakar`,
  description: TERMS_PAGE_DATA.intro,
  openGraph: {
    title: `${TERMS_PAGE_DATA.title} — Shilpakar`,
    description: TERMS_PAGE_DATA.intro,
  },
};

export default function TermsPage() {
  return (
    <LegalPageShell
      eyebrow={TERMS_PAGE_DATA.eyebrow}
      title={TERMS_PAGE_DATA.title}
      intro={TERMS_PAGE_DATA.intro}
      sections={TERMS_PAGE_DATA.sections}
    />
  );
}
