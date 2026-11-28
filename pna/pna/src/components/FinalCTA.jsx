export default function FinalCTA({ setCurrentPage }) {
  return (
    <section className="w-full py-space-xl lg:py-24">
      <div className="w-full max-w-[1080px] mx-auto px-margin-sm md:px-margin lg:px-margin-lg">
        <div className="glass-panel-strong rounded-3xl p-8 sm:p-12 lg:p-16 text-center flex flex-col items-center">
        {/* Section label */}
        <span className="font-label-md text-label-md text-secondary font-medium mb-space-sm block">
          Take the next step
        </span>

        {/* Headline */}
        <h2 className="font-headline-xl text-headline-xl lg:text-display-lg text-primary font-bold tracking-tight mb-space-sm">
          Start Building a Strong Financial Foundation Today
        </h2>

        {/* Subtext */}
        <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mb-space-lg">
          Join Prashidhda &amp; Associates for precision accounting,
          audits, and strategic growth. Speak directly with our executive leadership team.
        </p>

        {/* Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-space-md mb-space-md">
          <a
            className="inline-flex items-center gap-space-xs px-space-xl py-4 rounded-lg bg-secondary-container text-on-primary font-title-md text-title-md shadow-lg hover:bg-secondary transition-colors cursor-pointer"
            href="#"
            onClick={(e) => {
              e.preventDefault();
              if (setCurrentPage) setCurrentPage('contact');
            }}
          >
            <span>Schedule a Consultation</span>
            <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
          </a>
          <a
            className="inline-flex items-center gap-space-xs px-space-xl py-4 rounded-xl glass-panel text-primary font-title-md text-title-md hover:bg-white/90 transition-colors cursor-pointer"
            href="#"
            onClick={(e) => {
              e.preventDefault();
              if (setCurrentPage) setCurrentPage('contact');
            }}
          >
            <span className="material-symbols-outlined text-[20px] text-secondary">calendar_today</span>
            <span>Schedule a Meeting</span>
          </a>
        </div>

        {/* Confidentiality note */}
        <div className="flex items-center gap-space-xs text-on-surface-variant font-body-sm text-body-sm">
          <span className="material-symbols-outlined text-secondary text-[18px]">lock</span>
          <span>Strict Client Confidentiality Guaranteed</span>
        </div>
        </div>
      </div>
    </section>
  );
}
