import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { DETAIL_COPY } from '@/data/site';

export default function ProductNotFound() {
  return (
    <main
      id="main-content"
      className="relative z-10 flex-1 flex flex-col justify-center px-6 sm:px-12 py-12 max-w-2xl"
    >
      <p className="font-label text-label-md uppercase tracking-widest text-primary mb-3">
        404 · Showroom Catalogue
      </p>
      <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface">
        {DETAIL_COPY.notFoundTitle}
      </h1>
      <p className="font-body text-body-md text-on-surface-muted mt-4 max-w-xl">
        {DETAIL_COPY.notFoundBody}
      </p>
      <div className="mt-8">
        <Link
          href="/catalogue"
          className="inline-flex items-center gap-2 px-5 py-3 rounded-sm border border-outline text-on-surface hover:bg-surface-container transition-colors duration-state-change font-label text-label-lg"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          {DETAIL_COPY.backToCatalogue}
        </Link>
      </div>
    </main>
  );
}
