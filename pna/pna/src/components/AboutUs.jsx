import RevealOnScroll from './RevealOnScroll';
import ThreeButton from './ThreeButton';

export default function AboutUs({ setCurrentPage }) {
  return (
    <section className="w-full py-space-xl lg:py-24">
      <div className="w-full max-w-[1380px] mx-auto px-margin-sm md:px-margin lg:px-margin-lg">
        <RevealOnScroll>
          <div className="glass-panel-strong rounded-3xl p-8 sm:p-12 lg:p-16 flex flex-col items-center gap-space-md max-w-4xl mx-auto text-center">
            <h2 className="font-headline-xl text-headline-xl text-primary font-bold tracking-tight leading-snug">
              Customized Assurance, Rigorous Ethics, and Strategic Advisory in Nepal
            </h2>

            <div className="space-y-space-sm font-body-md text-body-md text-on-surface-variant">
              <p>
                <strong className="text-primary font-semibold">Prashidhda &amp; Associates, Chartered</strong> is a Chartered Accountancy firm established under the <span className="font-medium text-on-surface">Nepal Chartered Accountants Act, 1997</span> and <span className="font-medium text-on-surface">Nepal Chartered Accountant Regulations, 2004</span>.
              </p>
              <p>
                Registered under the leadership of <strong className="text-primary font-semibold">Mr. Prashidhda Neupane</strong>, Chartered Accountant, •	The firm was merged in 2019 as Shrestha & Neupane Associates, Chartered Accountants, for 6 years and was later converted a proprietor firm in 2026. The firm was established in 2018.</p>
            </div>

            <div className="pt-space-xs">
              <ThreeButton
                variant="primary"
                className="inline-flex items-center gap-space-xs px-space-lg py-3 rounded-xl bg-secondary-container text-on-primary font-title-md text-title-md btn-3d-primary hover:bg-secondary cursor-pointer"
                href="/about"
                onClick={(e) => {
                  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                  e.preventDefault();
                  if (setCurrentPage) setCurrentPage('about');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
              >
                <span>Explore Firm Profile</span>
                <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
              </ThreeButton>
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
