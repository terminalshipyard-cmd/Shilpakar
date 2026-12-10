import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { PageShell } from '@/components/layout/PageShell';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';

export const metadata: Metadata = {
  title: 'Commissions — Shilpakar',
  description:
    'Bespoke craft commissions and studio process — coming soon.',
};

export default function CommissionsPage() {
  return (
    <PageShell framed>
      <Header />
      <main
        id="main-content"
        className="relative z-10 flex-1 flex flex-col justify-center px-6 sm:px-12 py-12 max-w-2xl"
      >
        <p className="font-label text-label-md uppercase tracking-widest text-primary mb-3">
          Enquiry &amp; Bespoke Work
        </p>
        <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface">
          Commissions
        </h1>
        <p className="font-display text-headline-md text-on-surface-muted mt-3">
          Coming soon
        </p>
        <p
          id="process"
          className="font-body text-body-md text-on-surface-muted mt-5 max-w-xl"
        >
          Made-to-order commissions are scoped individually with workshops in
          Nepal, from initial drawings and material selection through crating
          and international dispatch.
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
