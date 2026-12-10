import type { Metadata } from 'next';
import { PRIVACY_PAGE_DATA } from '@/data/pages';
import { LegalPageShell } from '@/components/ui/LegalPageShell';

export const metadata: Metadata = {
  title: `${PRIVACY_PAGE_DATA.title} — Shilpakar`,
  description: PRIVACY_PAGE_DATA.intro,
  openGraph: {
    title: `${PRIVACY_PAGE_DATA.title} — Shilpakar`,
    description: PRIVACY_PAGE_DATA.intro,
  },
};

export default function PrivacyPage() {
  return (
    <LegalPageShell
      eyebrow={PRIVACY_PAGE_DATA.eyebrow}
      title={PRIVACY_PAGE_DATA.title}
      intro={PRIVACY_PAGE_DATA.intro}
      sections={PRIVACY_PAGE_DATA.sections}
    />
  );
}
