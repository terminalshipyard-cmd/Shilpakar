import RevealOnScroll from './RevealOnScroll';
import ThreeButton from './ThreeButton';

export default function CTABanner({ setCurrentPage }) {
  return (
    <section className="w-full ca-ledger-dark text-on-primary relative overflow-hidden py-space-xl lg:py-24">
      <div className="relative w-full max-w-[1380px] mx-auto px-margin-sm md:px-margin lg:px-margin-lg">
        <RevealOnScroll>
          <div className="glass-panel-dark rounded-3xl p-8 sm:p-12 lg:p-16 text-center flex flex-col items-center">
            {/* Section label */}
            <span className="font-label-md text-label-md text-secondary-fixed-dim font-medium mb-space-sm block">
              Free initial consultation
            </span>

            {/* Headline */}
            <h2 className="font-headline-xl text-headline-xl lg:text-display-lg text-on-primary font-bold max-w-4xl tracking-tight mb-space-md">
              Partner with Experienced Financial Experts to Secure Your Business Future
            </h2>

            {/* Subtext */}
            <p className="font-body-lg text-body-lg text-on-primary-container max-w-2xl mb-space-lg">
              Book a complimentary confidential consultation with a Senior Partner to discuss
              your corporate audit, tax compliance, or strategic advisory requirements.
            </p>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row items-center gap-space-md">
              <ThreeButton
                variant="primary"
                className="inline-flex items-center gap-space-xs px-space-xl py-4 rounded-xl bg-secondary-container text-on-primary font-title-md text-title-md btn-3d-primary hover:bg-secondary cursor-pointer"
                href="/contact"
                onClick={(e) => {
                  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                  e.preventDefault();
                  if (setCurrentPage) setCurrentPage('contact');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
              >
                <span>Schedule a Consultation</span>
                <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
              </ThreeButton>
              <a
                href="tel:+977015354068"
                aria-label="Call Prashidhda and Associates directly at +977-01-5354068"
                className="inline-flex items-center gap-2.5 px-5 py-3.5 rounded-xl bg-white/10 border border-white/20 text-on-primary font-title-md text-title-md hover:bg-white/15 active:translate-y-px transition-[background-color,transform] cursor-pointer"
              >
                <span className="material-symbols-outlined text-secondary-container text-[22px]">
                  phone_in_talk
                </span>
                <span>
                  Or call direct:{' '}
                  <span className="underline decoration-secondary-fixed-dim/70 underline-offset-4 font-semibold">
                    +977-01-5354068
                  </span>
                </span>
              </a>
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
