import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { CATALOGUE_COPY } from '@/data/site';
import type { ResolvedProduct } from '@/lib/assets';

interface ProductCardProps {
  product: ResolvedProduct;
  priority?: boolean;
}

function formatPrice(price: number, currency: string): string {
  return `${currency} $${price.toLocaleString('en-US')}`;
}

export function ProductCard({ product, priority = false }: ProductCardProps) {
  const primaryImage = product.resolvedImages[0];
  const detailHref = `/catalogue/${product.slug}`;

  return (
    <article className="h-full rounded-sm border border-outline/40 bg-surface flex flex-col justify-between overflow-hidden transition-colors duration-state-change hover:border-outline">
      <Link
        href={detailHref}
        className="relative h-64 sm:h-72 bg-primary flex items-center justify-center overflow-hidden p-4 group focus-visible:outline-primary"
        aria-label={`View ${product.name}`}
      >
        {/* Copper circle stage motif */}
        <svg
          className="w-44 h-44 sm:w-48 sm:h-48 transition-transform duration-surface-enter group-hover:scale-[1.03]"
          viewBox="0 0 200 200"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="100" cy="100" r="88" fill="#B08D57" opacity="0.85" />
          <circle
            cx="100"
            cy="100"
            r="94"
            stroke="#FAF6F0"
            strokeWidth="0.75"
            opacity="0.6"
          />
        </svg>

        <div className="absolute inset-0 flex items-center justify-center p-4">
          <Image
            src={primaryImage.src}
            alt={primaryImage.alt}
            width={primaryImage.width}
            height={primaryImage.height}
            priority={priority}
            sizes="(max-width: 640px) 92vw, (max-width: 1024px) 44vw, 280px"
            className={
              primaryImage.isTransparentCutout
                ? 'h-56 sm:h-60 w-52 object-contain transition-transform duration-surface-enter group-hover:scale-[1.03]'
                : 'h-52 w-44 object-cover rounded-sm border border-surface-container-low/60 shadow-sm transition-transform duration-surface-enter group-hover:scale-[1.03]'
            }
          />
        </div>
      </Link>

      <div className="p-4 flex flex-col gap-3 flex-1 justify-between">
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center justify-between gap-2">
            <span className="font-label text-label-sm uppercase tracking-wider px-2 py-0.5 rounded-xs bg-surface-container border border-outline/40 text-on-surface-muted w-max">
              {product.leadTime}
            </span>
            <span className="font-label text-label-sm uppercase tracking-wider text-primary">
              {product.collection}
            </span>
          </div>

          <h2 className="font-title text-title-lg text-on-surface">
            <Link
              href={detailHref}
              className="hover:text-primary transition-colors duration-state-change focus-visible:outline-primary"
            >
              {product.name}
            </Link>
          </h2>

          <p className="font-body text-body-sm text-on-surface-muted">
            {product.materialFilter}
          </p>
          <p className="font-body text-body-sm text-on-surface-muted tabular-nums">
            {product.dimensions}
          </p>
        </div>

        <div className="pt-3 border-t border-outline/30 flex items-center justify-between gap-2">
          <div className="flex flex-col">
            <span className="font-label text-label-sm text-on-surface-muted">
              {CATALOGUE_COPY.startingFromLabel}
            </span>
            <span className="font-title text-title-md font-semibold text-on-surface tabular-nums">
              {formatPrice(product.price, product.currency)}
            </span>
          </div>

          <Link
            href={detailHref}
            className="inline-flex items-center gap-1 font-label text-label-md uppercase tracking-wider text-primary hover:text-primary-hover transition-colors duration-state-change py-1"
          >
            <span>{CATALOGUE_COPY.cardEnquireLabel}</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
