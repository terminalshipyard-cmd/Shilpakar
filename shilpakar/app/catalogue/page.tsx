import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { PageShell } from '@/components/layout/PageShell';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';

export const metadata: Metadata = {
  title: 'Catalogue — Shilpakar',
  description:
    'Curated catalogue of contemporary Nepali craftsmanship — coming soon.',
};

export default function CataloguePage() {
  return (
    <PageShell framed>
      <Header />
      <main
        id="main-content"
        className="relative z-10 flex-1 flex flex-col justify-center px-6 sm:px-12 py-12 max-w-2xl"
      >
        <p className="font-label text-label-md uppercase tracking-widest text-primary mb-3">
          Showroom Preview
        </p>
        <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface">
          Catalogue
        </h1>
        <p className="font-display text-headline-md text-on-surface-muted mt-3">
          Coming soon
        </p>
        <p
          id="about"
          className="font-body text-body-md text-on-surface-muted mt-5 max-w-xl"
        >
          Shilpakar presents contemporary Nepali stonework, architectural
          woodcarving, and copperwork by independent workshops for private
          residences and international interiors. This is an enquiry showroom
          only.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-sm border border-outline text-on-surface hover:bg-surface-container transition-colors duration-state-change font-label text-label-lg"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            Back to Showroom
          </Link>
        </div>
      </main>
      <Footer />
    </PageShell>
  );
}
