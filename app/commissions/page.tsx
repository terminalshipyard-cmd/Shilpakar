import type { Metadata } from 'next';
import { FORMS_COPY } from '@/data/site';
import { TimelineSteps } from '@/components/ui/TimelineSteps';
import { MaterialPreviewPanel } from '@/components/commissions/MaterialPreviewPanel';
import { CommissionForm } from '@/components/forms/CommissionForm';

export const metadata: Metadata = {
  title: 'Commissions — Shilpakar',
  description:
    'Commission a bespoke stone, woodcarving, or copperwork piece directly with independent workshops in Nepal.',
  openGraph: {
    title: 'Commissions — Shilpakar',
    description:
      'Submit dimensions, material preferences, and reference sketches for a written bespoke craft quote.',
  },
};

interface CommissionsPageProps {
  searchParams?: { piece?: string };
}

export default function CommissionsPage({ searchParams }: CommissionsPageProps) {
  const initialPieceSlug = searchParams?.piece?.trim() ?? '';
  const fullTitle = `${FORMS_COPY.commission.titlePrefix}${FORMS_COPY.commission.titleAccent}`;

  return (
    <main
      id="main-content"
      className="relative z-10 flex-1 px-4 sm:px-8 py-8 sm:py-10 grid grid-cols-12 gap-8 lg:gap-10 items-start"
    >
        {/* Left Column: Heading, Intro, 4-Step Timeline & Material Preview */}
        <section
          className="col-span-12 lg:col-span-5 flex flex-col gap-7"
          aria-label="Commission overview and process"
        >
          <div className="flex flex-col gap-3">
            <span className="font-label text-label-md uppercase tracking-widest text-primary">
              {FORMS_COPY.commission.eyebrow}
            </span>
            <h1 className="relative inline-block">
              <span
                aria-hidden="true"
                className="font-display text-display-lg-mobile md:text-display-lg text-on-surface/5 absolute -top-1.5 -left-1.5 sm:-top-2 sm:-left-2 select-none pointer-events-none"
              >
                {fullTitle}
              </span>
              <span className="relative font-display text-display-lg-mobile md:text-display-lg text-on-surface">
                {FORMS_COPY.commission.titlePrefix}
                <span className="text-primary">{FORMS_COPY.commission.titleAccent}</span>
              </span>
            </h1>
            <p className="font-body text-body-md sm:text-body-lg text-on-surface-muted text-pretty">
              {FORMS_COPY.commission.intro}
            </p>
          </div>

          <TimelineSteps
            id="process"
            heading={FORMS_COPY.commission.stepsHeading}
            steps={FORMS_COPY.commission.steps}
          />

          <MaterialPreviewPanel />
        </section>

        {/* Right Column: Commission Brief Form */}
        <section
          className="col-span-12 lg:col-span-7"
          aria-label="Commission request form"
        >
          <div className="rounded-sm border border-outline/50 bg-surface-container-low/90 p-5 sm:p-7">
            <CommissionForm initialPieceSlug={initialPieceSlug} />
          </div>
        </section>
    </main>
  );
}
