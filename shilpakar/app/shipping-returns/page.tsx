import type { Metadata } from 'next';
import { SHIPPING_PAGE_DATA } from '@/data/pages';
import { LegalPageShell } from '@/components/ui/LegalPageShell';

export const metadata: Metadata = {
  title: `${SHIPPING_PAGE_DATA.title} — Shilpakar`,
  description: SHIPPING_PAGE_DATA.intro,
  openGraph: {
    title: `${SHIPPING_PAGE_DATA.title} — Shilpakar`,
    description: SHIPPING_PAGE_DATA.intro,
  },
};

export default function ShippingReturnsPage() {
  return (
    <LegalPageShell
      eyebrow={SHIPPING_PAGE_DATA.eyebrow}
      title={SHIPPING_PAGE_DATA.title}
      intro={SHIPPING_PAGE_DATA.intro}
      sections={SHIPPING_PAGE_DATA.sections}
    />
  );
}
