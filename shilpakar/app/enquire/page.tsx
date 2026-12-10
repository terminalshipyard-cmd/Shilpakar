import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { CATALOGUE_COPY, FOOTER_COPY, FORMS_COPY } from '@/data/site';
import { resolveProductBySlug } from '@/lib/assets';
import { TimelineSteps } from '@/components/ui/TimelineSteps';
import { EnquiryForm } from '@/components/forms/EnquiryForm';

export const metadata: Metadata = {
  title: 'Enquire About a Piece — Shilpakar',
  description:
    'Send a direct piece enquiry to Shilpakar for a written quote including workshop lead time and international crating.',
  openGraph: {
    title: 'Enquire About a Piece — Shilpakar',
    description:
      'Direct showroom enquiry for contemporary Nepali sculpture, woodcarving, and copperwork.',
  },
};

interface EnquirePageProps {
  searchParams?: { piece?: string };
}

export default function EnquirePage({ searchParams }: EnquirePageProps) {
  const pieceSlug = searchParams?.piece?.trim() ?? '';
  const selectedProduct = pieceSlug ? resolveProductBySlug(pieceSlug) : null;
  const primaryImage = selectedProduct?.resolvedImages[0] ?? null;

  return (
    <main
      id="main-content"
      className="relative z-10 flex-1 px-4 sm:px-8 py-8 sm:py-10 grid grid-cols-12 gap-8 lg:gap-10 items-start"
    >
        {/* Left Column: Heading, Piece Summary Card & 4-Step Timeline */}
        <section
          className="col-span-12 lg:col-span-5 flex flex-col gap-7"
          aria-label="Piece summary and enquiry steps"
        >
          <div className="flex flex-col gap-3">
            <span className="font-label text-label-md uppercase tracking-widest text-primary">
              {FORMS_COPY.enquiry.eyebrow}
            </span>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
              {FORMS_COPY.enquiry.title}
            </h1>
            <p className="font-body text-body-md sm:text-body-lg text-on-surface-muted text-pretty">
              {FORMS_COPY.enquiry.intro}
            </p>
          </div>

          {/* Piece Summary Card */}
          {selectedProduct && primaryImage ? (
            <div className="rounded-sm border border-outline/50 bg-surface-container-low overflow-hidden">
              <div className="relative h-56 sm:h-60 bg-primary flex items-center justify-center p-4">
                <svg
                  className="w-44 h-44"
                  viewBox="0 0 200 200"
                  fill="none"
                  aria-hidden="true"
                >
                  <circle cx="100" cy="100" r="88" fill="#B08D57" opacity="0.85" />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center p-4">
                  <Image
                    src={primaryImage.src}
                    alt={primaryImage.alt}
                    width={primaryImage.width}
                    height={primaryImage.height}
                    sizes="220px"
                    className={
                      primaryImage.isTransparentCutout
                        ? 'h-48 w-44 object-contain'
                        : 'h-48 w-40 object-cover rounded-xs border border-surface-container-low/60'
                    }
                  />
                </div>
              </div>

              <div className="p-5 flex flex-col gap-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-label text-label-sm uppercase tracking-wider px-2 py-0.5 rounded-xs bg-surface-container border border-outline/40 text-on-surface-muted">
                    {selectedProduct.collection}
                  </span>
                  <Link
                    href="/catalogue"
                    className="font-label text-label-sm uppercase tracking-wider text-primary hover:underline"
                  >
                    {FORMS_COPY.enquiry.changePieceLabel}
                  </Link>
                </div>

                <h2 className="font-title text-title-lg text-on-surface">
                  {selectedProduct.name}
                </h2>
                <p className="font-body text-body-sm text-on-surface-muted tabular-nums">
                  {selectedProduct.materialFilter} · {selectedProduct.dimensions} ·{' '}
                  {selectedProduct.leadTime}
                </p>
                <p className="font-title text-title-md text-on-surface tabular-nums pt-1">
                  {CATALOGUE_COPY.startingFromLabel} {selectedProduct.currency} $
                  {selectedProduct.price.toLocaleString('en-US')}
                </p>
                <p className="font-body text-body-sm text-on-surface-muted">
                  {FORMS_COPY.startingEstimateNote}
                </p>
                <p className="font-label text-label-sm uppercase tracking-wider text-on-surface-muted pt-1 border-t border-outline/30">
                  {FOOTER_COPY.sampleNote}
                </p>
              </div>
            </div>
          ) : (
            <div className="rounded-sm border border-outline/50 bg-surface-container-low p-5 flex flex-col gap-2">
              <div className="flex items-center justify-between gap-2">
                <span className="font-label text-label-sm uppercase tracking-wider px-2 py-0.5 rounded-xs bg-surface-container border border-outline/40 text-on-surface-muted">
                  Catalogue
                </span>
                <Link
                  href="/catalogue"
                  className="font-label text-label-sm uppercase tracking-wider text-primary hover:underline"
                >
                  Browse pieces
                </Link>
              </div>
              <h2 className="font-title text-title-lg text-on-surface">
                {FORMS_COPY.enquiry.generalPieceTitle}
              </h2>
              <p className="font-body text-body-sm text-on-surface-muted">
                {FORMS_COPY.enquiry.generalPieceBody}
              </p>
              <p className="font-body text-body-sm text-on-surface-muted">
                {FORMS_COPY.startingEstimateNote}
              </p>
            </div>
          )}

          <TimelineSteps
            heading={FORMS_COPY.enquiry.stepsHeading}
            steps={FORMS_COPY.enquiry.steps}
          />
        </section>

        {/* Right Column: Standalone Enquiry Form */}
        <section className="col-span-12 lg:col-span-7" aria-label="Piece enquiry form">
          <div className="rounded-sm border border-outline/50 bg-surface-container-low p-5 sm:p-7">
            <EnquiryForm
              idPrefix="pg-enq"
              pieceSlug={selectedProduct?.slug ?? ''}
              pieceName={selectedProduct?.name ?? ''}
              variant="standalone"
            />
          </div>
        </section>
    </main>
  );
}
