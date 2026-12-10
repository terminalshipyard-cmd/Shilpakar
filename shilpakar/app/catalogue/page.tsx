import { Suspense } from 'react';
import type { Metadata } from 'next';
import { CATALOGUE_COPY } from '@/data/site';
import { resolveProductsAssets } from '@/lib/assets';
import { PageIntro } from '@/components/ui/PageIntro';
import { CatalogueClient } from '@/components/catalogue/CatalogueClient';

export const metadata: Metadata = {
  title: 'The Catalogue — Shilpakar',
  description:
    'Browse contemporary Nepali stoneware, woodcarving, and copperwork available for direct showroom enquiry and custom commissions.',
  openGraph: {
    title: 'The Catalogue — Shilpakar',
    description:
      'Browse contemporary Nepali stoneware, woodcarving, and copperwork available for direct showroom enquiry and custom commissions.',
  },
};

export default function CataloguePage() {
  const resolvedProducts = resolveProductsAssets();

  return (
    <>
      <PageIntro
        eyebrow={CATALOGUE_COPY.eyebrow}
        titlePrefix={CATALOGUE_COPY.titlePrefix}
        titleAccent={CATALOGUE_COPY.titleAccent}
        description={CATALOGUE_COPY.description}
      />
      <Suspense
        fallback={
          <main
            id="main-content"
            className="relative z-10 flex-1 bg-surface-container-low/80 px-4 sm:px-8 py-12"
          >
            <p className="font-body text-body-md text-on-surface-muted">
              Loading catalogue...
            </p>
          </main>
        }
      >
        <CatalogueClient products={resolvedProducts} />
      </Suspense>
    </>
  );
}
