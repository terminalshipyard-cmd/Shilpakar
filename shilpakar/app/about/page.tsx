import type { Metadata } from 'next';
import Image from 'next/image';
import { FOOTER_COPY } from '@/data/site';
import { ABOUT_COPY, BRAND_VALUES, SAMPLE_WORKSHOPS } from '@/data/workshops';
import { CtaBand } from '@/components/ui/CtaBand';

export const metadata: Metadata = {
  title: 'About — Shilpakar',
  description:
    'About Shilpakar and how we partner with independent metalworking, woodcarving, and stone workshops in Nepal.',
  openGraph: {
    title: 'About — Shilpakar',
    description:
      'Curated contemporary Nepali craft showroom connecting international collectors and designers with independent studios.',
  },
};

export default function AboutPage() {
  const fullTitle = `${ABOUT_COPY.titlePrefix}${ABOUT_COPY.titleAccent}`;

  return (
    <main id="main-content" className="relative z-10 flex-1 flex flex-col">
        {/* 1. Hero: Portrait Inside a Copper Ring */}
        <section className="px-4 sm:px-8 py-10 sm:py-12 border-b border-outline/40 grid grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="col-span-12 lg:col-span-7 flex flex-col gap-4">
            <span className="font-label text-label-md uppercase tracking-widest text-primary">
              {ABOUT_COPY.eyebrow}
            </span>
            <h1 className="relative inline-block">
              <span
                aria-hidden="true"
                className="font-display text-display-lg-mobile md:text-display-lg text-on-surface/5 absolute -top-1.5 -left-1.5 sm:-top-2 sm:-left-2 select-none pointer-events-none"
              >
                {fullTitle}
              </span>
              <span className="relative font-display text-display-lg-mobile md:text-display-lg text-on-surface">
                {ABOUT_COPY.titlePrefix}
                <span className="text-primary">{ABOUT_COPY.titleAccent}</span>
              </span>
            </h1>
            <p className="font-body text-body-md sm:text-body-lg text-on-surface-muted max-w-xl text-pretty">
              {ABOUT_COPY.intro}
            </p>
          </div>

          <div className="col-span-12 lg:col-span-5 relative flex items-center justify-center">
            <svg
              className="w-[260px] h-[260px] sm:w-[320px] sm:h-[320px]"
              viewBox="0 0 400 400"
              fill="none"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="aboutCopperRing" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#B08D57" />
                  <stop offset="100%" stopColor="#A8492E" />
                </linearGradient>
              </defs>
              <circle
                cx="200"
                cy="200"
                r="184"
                fill="url(#aboutCopperRing)"
                opacity="0.75"
              />
              <circle
                cx="200"
                cy="200"
                r="194"
                stroke="#B08D57"
                strokeWidth="1"
                opacity="0.7"
              />
            </svg>
            <div className="absolute w-[200px] h-[200px] sm:w-[252px] sm:h-[252px] rounded-full overflow-hidden border-2 border-surface-container-low bg-surface-container">
              <Image
                src={ABOUT_COPY.portraitSrc}
                alt={ABOUT_COPY.portraitAlt}
                width={360}
                height={360}
                priority
                sizes="(max-width: 640px) 200px, 252px"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </section>

        {/* 2. Brand Story in Serif Pull Quotes */}
        <section className="px-4 sm:px-8 py-10 sm:py-12 bg-surface-container-low/70 border-b border-outline/40 grid grid-cols-12 gap-6 lg:gap-10 items-start">
          <div className="col-span-12 lg:col-span-7 border-l-2 border-primary pl-5 sm:pl-6 py-1">
            <blockquote className="font-headline italic text-headline-lg-mobile sm:text-headline-md text-on-surface text-pretty">
              {ABOUT_COPY.pullQuote}
            </blockquote>
          </div>

          <div className="col-span-12 lg:col-span-5 flex flex-col gap-3">
            {ABOUT_COPY.storyParagraphs.map((paragraph) => (
              <p
                key={paragraph}
                className="font-body text-body-md text-on-surface-muted text-pretty"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </section>

        {/* 3. Our Workshops Grid (Sample Data with Permission-based story labels) */}
        <section className="px-4 sm:px-8 py-10 sm:py-12 border-b border-outline/40 flex flex-col gap-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-3">
            <div className="flex flex-col gap-1">
              <span className="font-label text-label-md uppercase tracking-widest text-primary">
                {ABOUT_COPY.workshopsEyebrow}
              </span>
              <h2 className="font-headline text-headline-lg-mobile sm:text-headline-lg text-on-surface">
                {ABOUT_COPY.workshopsTitle}
              </h2>
            </div>
            <span className="font-body text-body-sm text-on-surface-muted">
              {ABOUT_COPY.workshopsNote}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {SAMPLE_WORKSHOPS.map((workshop) => (
              <article
                key={workshop.id}
                className="h-full rounded-sm border border-outline/40 bg-surface-container-low overflow-hidden flex flex-col justify-between"
              >
                <Image
                  src={workshop.imageSrc}
                  alt={workshop.imageAlt}
                  width={workshop.imageWidth}
                  height={workshop.imageHeight}
                  sizes="(max-width: 768px) 92vw, 380px"
                  className="w-full h-48 object-cover border-b border-outline/30"
                />

                <div className="p-5 flex flex-col gap-3 flex-1 justify-between">
                  <div className="flex flex-col gap-1.5">
                    <span className="font-label text-label-sm uppercase tracking-wider px-2.5 py-0.5 rounded-xs bg-surface-container border border-outline/40 text-on-surface-muted w-max">
                      {workshop.permissionLabel}
                    </span>
                    <h3 className="font-title text-title-lg text-on-surface">
                      {workshop.name}
                    </h3>
                    <p className="font-label text-label-md text-primary">
                      {workshop.disciplineLine}
                    </p>
                    <p className="font-body text-body-sm text-on-surface-muted">
                      {workshop.summary}
                    </p>
                  </div>

                  {workshop.isSamplePreview && (
                    <span className="font-label text-label-sm uppercase tracking-wider text-on-surface-muted pt-2 border-t border-outline/30">
                      {FOOTER_COPY.sampleNote}
                    </span>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* 4. Values Row */}
        <section className="px-4 sm:px-8 py-10 bg-surface-container-low/70 border-b border-outline/40 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {BRAND_VALUES.map((val) => (
            <div
              key={val.title}
              className="pt-3 border-t border-outline flex flex-col gap-1.5"
            >
              <h3 className="font-title text-title-lg text-on-surface">{val.title}</h3>
              <p className="font-body text-body-sm text-on-surface-muted">
                {val.description}
              </p>
            </div>
          ))}
        </section>

        {/* 5. Closing Commission CTA Band */}
      <CtaBand
        eyebrow={ABOUT_COPY.ctaEyebrow}
        headline={ABOUT_COPY.ctaHeadline}
        body={ABOUT_COPY.ctaBody}
        buttonLabel={ABOUT_COPY.ctaButtonLabel}
        buttonHref={ABOUT_COPY.ctaButtonHref}
      />
    </main>
  );
}
