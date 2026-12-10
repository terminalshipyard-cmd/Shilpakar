'use client';

import Image from 'next/image';
import Link from 'next/link';
import { X } from 'lucide-react';
import { CATALOGUE_COPY, FORMS_COPY } from '@/data/site';
import type { ResolvedProduct } from '@/lib/assets';
import { useFocusTrap } from '@/lib/useFocusTrap';
import { EnquiryForm } from '../forms/EnquiryForm';

interface EnquirySlideOverProps {
  isOpen: boolean;
  onClose: () => void;
  product: ResolvedProduct;
}

export function EnquirySlideOver({ isOpen, onClose, product }: EnquirySlideOverProps) {
  const drawerRef = useFocusTrap(isOpen, onClose);

  if (!isOpen) return null;

  const primaryImage = product.resolvedImages[0];

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        className="fixed inset-0 bg-charcoal/40 backdrop-blur-[1px]"
        aria-hidden="true"
        onClick={onClose}
      />

      <div
        ref={drawerRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="enquiry-slideover-title"
        tabIndex={-1}
        className="relative z-10 w-full max-w-xl bg-surface-container-low border-l border-outline/50 h-full flex flex-col shadow-xl"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 px-5 sm:px-6 py-4 border-b border-outline/40 bg-surface-container-low">
          <div>
            <span className="font-label text-label-sm uppercase tracking-widest text-primary">
              {FORMS_COPY.enquiry.eyebrow}
            </span>
            <h2
              id="enquiry-slideover-title"
              className="font-display text-headline-md text-on-surface mt-0.5"
            >
              {FORMS_COPY.enquiry.title}
            </h2>
          </div>

          <button
            type="button"
            aria-label="Close enquiry panel"
            onClick={onClose}
            className="w-10 h-10 rounded-xs border border-outline/50 flex items-center justify-center text-on-surface hover:bg-primary hover:text-on-primary transition-colors duration-state-change shrink-0"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable Body: Prefilled Piece Summary + Form */}
        <div className="flex-1 overflow-y-auto px-5 sm:px-6 py-5 flex flex-col gap-6">
          {/* Compact Piece Summary Card */}
          <div className="rounded-sm border border-outline/50 bg-surface p-3.5 flex items-center gap-4">
            <div className="w-20 h-20 rounded-xs bg-primary flex items-center justify-center shrink-0 overflow-hidden p-1.5">
              <Image
                src={primaryImage.src}
                alt={primaryImage.alt}
                width={primaryImage.width}
                height={primaryImage.height}
                sizes="80px"
                className={
                  primaryImage.isTransparentCutout
                    ? 'w-full h-full object-contain'
                    : 'w-full h-full object-cover rounded-xs'
                }
              />
            </div>

            <div className="flex-1 min-w-0 flex flex-col gap-0.5">
              <div className="flex items-center justify-between gap-2">
                <span className="font-label text-label-sm uppercase tracking-wider text-on-surface-muted">
                  {product.collection}
                </span>
                <Link
                  href="/catalogue"
                  onClick={onClose}
                  className="font-label text-label-sm uppercase tracking-wider text-primary hover:underline shrink-0"
                >
                  {FORMS_COPY.enquiry.changePieceLabel}
                </Link>
              </div>
              <p className="font-title text-title-md text-on-surface truncate">
                {product.name}
              </p>
              <p className="font-body text-body-sm text-on-surface-muted tabular-nums">
                {CATALOGUE_COPY.startingFromLabel} {product.currency} $
                {product.price.toLocaleString('en-US')} · {product.leadTime}
              </p>
              <p className="font-body text-label-sm text-on-surface-muted">
                {FORMS_COPY.startingEstimateNote}
              </p>
            </div>
          </div>

          <EnquiryForm
            idPrefix="slideover-enq"
            pieceSlug={product.slug}
            pieceName={product.name}
            variant="panel"
          />
        </div>
      </div>
    </div>
  );
}
