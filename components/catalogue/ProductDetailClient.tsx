'use client';

import { useState } from 'react';
import Link from 'next/link';
import { DETAIL_COPY } from '@/data/site';
import type { ResolvedProduct } from '@/lib/assets';
import { ProductViewer } from './ProductViewer';
import { SpecTable } from './SpecTable';
import { ProvenanceBadge } from './ProvenanceBadge';
import { ProductCard } from './ProductCard';
import { EnquirySlideOver } from './EnquirySlideOver';

interface ProductDetailClientProps {
  product: ResolvedProduct;
  relatedProducts: ResolvedProduct[];
}

export function ProductDetailClient({
  product,
  relatedProducts,
}: ProductDetailClientProps) {
  const [enquiryOpen, setEnquiryOpen] = useState(false);

  return (
    <>
      <main
        id="main-content"
        className="relative z-10 flex-1 px-4 sm:px-8 py-6 sm:py-8 flex flex-col gap-12"
      >
        {/* Main Two-Column Product Detail */}
        <div className="grid grid-cols-12 gap-8 lg:gap-10 items-start">
          <ProductViewer product={product} />

          {/* Right Column: Title, Price, Specs, Provenance & Enquiry CTAs */}
          <section
            className="col-span-12 lg:col-span-6 flex flex-col gap-6 pt-1"
            aria-label="Piece details and enquiry"
          >
            <div className="flex flex-col gap-2">
              <span className="font-label text-label-md uppercase tracking-widest text-primary">
                {product.collection} · {product.materialFilter}
              </span>

              <h1 className="font-headline text-headline-lg-mobile sm:text-headline-lg text-on-surface text-balance">
                {product.name}
              </h1>

              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 pt-1">
                <span className="font-title text-title-lg text-on-surface tabular-nums">
                  {DETAIL_COPY.startingFromPrefix} {product.currency} $
                  {product.price.toLocaleString('en-US')}
                </span>
                <span className="font-body text-body-sm text-on-surface-muted">
                  {DETAIL_COPY.madeToOrderNote}
                </span>
              </div>

              <p className="font-body text-body-sm text-on-surface-muted">
                {DETAIL_COPY.shippingDutiesNote}
              </p>

              <p className="font-body text-body-md text-on-surface-muted pt-2 text-pretty">
                {product.description}
              </p>
            </div>

            <SpecTable
              material={product.material}
              dimensions={product.dimensions}
              weight={product.weight}
              leadTime={product.leadTime}
              careNotes={product.careNotes}
            />

            <ProvenanceBadge
              provenance={product.provenance}
              isSamplePreview={product.isSamplePreview}
            />

            {/* Enquiry Actions */}
            <div className="flex flex-wrap items-center gap-3 sm:gap-4 pt-1">
              <button
                type="button"
                onClick={() => setEnquiryOpen(true)}
                className="inline-flex items-center justify-center px-6 py-3 rounded-sm text-on-primary font-label text-label-lg uppercase tracking-widest transition-opacity duration-state-change hover:opacity-90"
                style={{ background: 'var(--gradient-cta)' }}
              >
                {DETAIL_COPY.primaryCtaLabel}
              </button>

              <Link
                href={`/commissions?piece=${encodeURIComponent(product.slug)}`}
                className="inline-flex items-center justify-center px-5 py-3 rounded-sm border border-outline text-on-surface hover:bg-surface-container transition-colors duration-state-change font-label text-label-lg"
              >
                {DETAIL_COPY.secondaryCtaLabel}
              </Link>
            </div>
          </section>
        </div>

        {/* You May Also Like Row */}
        {relatedProducts.length > 0 && (
          <section
            aria-labelledby="related-pieces-heading"
            className="pt-8 border-t border-outline/40 flex flex-col gap-5"
          >
            <div className="flex items-baseline justify-between gap-4">
              <h2
                id="related-pieces-heading"
                className="font-headline text-headline-md text-on-surface"
              >
                {DETAIL_COPY.relatedTitle}
              </h2>
              <Link
                href={`/catalogue?category=${encodeURIComponent(product.collection)}`}
                className="font-label text-label-md uppercase tracking-wider text-primary hover:underline"
              >
                View {product.collection}
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 items-stretch">
              {relatedProducts.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </section>
        )}
      </main>

      <EnquirySlideOver
        isOpen={enquiryOpen}
        onClose={() => setEnquiryOpen(false)}
        product={product}
      />
    </>
  );
}
