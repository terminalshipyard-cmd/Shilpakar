interface PageIntroProps {
  eyebrow: string;
  titlePrefix: string;
  titleAccent: string;
  description: string;
  showCornerMotif?: boolean;
}

export function PageIntro({
  eyebrow,
  titlePrefix,
  titleAccent,
  description,
  showCornerMotif = true,
}: PageIntroProps) {
  const fullTitle = `${titlePrefix}${titleAccent}`;

  return (
    <section className="relative z-10 px-4 sm:px-8 py-8 sm:py-12 border-b border-outline/40 overflow-hidden grid grid-cols-12 items-center gap-6">
      <div className="col-span-12 lg:col-span-8 flex flex-col gap-3">
        <span className="font-label text-label-md uppercase tracking-widest text-primary">
          {eyebrow}
        </span>
        <h1 className="relative inline-block">
          <span
            aria-hidden="true"
            className="font-display text-display-lg-mobile md:text-display-lg text-on-surface/5 absolute -top-1.5 -left-1.5 sm:-top-2 sm:-left-2 select-none pointer-events-none"
          >
            {fullTitle}
          </span>
          <span className="relative font-display text-display-lg-mobile md:text-display-lg text-on-surface">
            {titlePrefix}
            <span className="text-primary">{titleAccent}</span>
          </span>
        </h1>
        <p className="font-body text-body-md sm:text-body-lg text-on-surface-muted max-w-2xl text-pretty">
          {description}
        </p>
      </div>

      {showCornerMotif && (
        <svg
          className="pointer-events-none hidden md:block absolute -right-24 -bottom-24 w-[280px] lg:w-[320px] h-[280px] lg:h-[320px]"
          viewBox="0 0 400 400"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="pageIntroArc" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#B08D57" />
              <stop offset="100%" stopColor="#A8492E" />
            </linearGradient>
          </defs>
          <path
            d="M 200 200 L 200 20 A 180 180 0 1 0 380 200 Z"
            fill="url(#pageIntroArc)"
            opacity="0.65"
          />
          <circle
            cx="200"
            cy="200"
            r="192"
            stroke="#B08D57"
            strokeWidth="1"
            opacity="0.7"
          />
        </svg>
      )}
    </section>
  );
}
