import { useState } from 'react';
import ThreeButton from './ThreeButton';

const stats = [
  {
    number: '10+',
    label: 'Years in Business',
    color: '#38bdf8',
    description: 'Established in 2018, the firm has a decade of experience in the field of accounting, auditing and advisories.',
  },
  {
    number: '300+',
    label: 'Satisfied Clients',
    color: '#fdba74',
    description:
      'Specializing in assurance, investigation, ERP advisory, donor audits, valuation & other advisories, we have a long list of satisfied clients.',
  },
  {
    number: '100%',
    label: 'Quality Professional Service',
    color: '#34d399',
    description:
      'Giving optimal consideration to professional ethics, quality of work, independence, and competence.',
  },
];

export default function Hero({ setCurrentPage }) {
  const [tilt, setTilt] = useState({ rotateX: 4, rotateY: -6 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rotateX: Number((-y * 10).toFixed(2)),
      rotateY: Number((x * 12).toFixed(2)),
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 4, rotateY: -6 });
  };

  const handleScrollDown = () => {
    const nextSection = document.getElementById('about-us') || document.getElementById('services-directory');
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollBy({ top: window.innerHeight * 0.85, behavior: 'smooth' });
    }
  };

  return (
    <section className="relative w-full min-h-[calc(100vh-80px)] flex flex-col justify-between ca-ledger-bg overflow-hidden border-b border-primary/10">
      {/* Soft ambient editorial light-field & architectural axis lines */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute -top-32 -right-32 w-[560px] h-[560px] rounded-full bg-secondary-container/[0.07] blur-3xl" />
        <div className="absolute -bottom-40 -left-24 w-[480px] h-[480px] rounded-full bg-primary/[0.05] blur-3xl" />
        <div className="max-w-[1440px] mx-auto h-full border-x border-primary/[0.04]" />
      </div>

      {/* Main Content Area */}
      <div className="relative z-10 flex-1 flex items-center w-full max-w-[1440px] mx-auto px-margin-sm md:px-margin lg:px-16 xl:px-24 py-12 md:py-20">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-center">

          {/* ── Left Column ─────────────────────────────────── */}
          <div className="lg:col-span-6 flex flex-col gap-space-md z-10">

            {/* Headline — editorial scale with serif italic accent */}
            <h1 className="hero-stagger-1 text-[30px] sm:text-5xl lg:text-[62px] font-medium text-primary tracking-tight leading-[1.08] break-words">
              <span className="sr-only">Prashidhda &amp; Associates — Chartered Accountants: </span>
              Trustworthy.<br />
              Experienced.<br />
              <span className="italic font-serif font-medium text-secondary relative inline-block">
                Professional.
                <span className="absolute left-0 -bottom-1.5 w-full h-[3px] bg-secondary-container/85 rounded-full" />
              </span>
            </h1>

            {/* Paragraph */}
            <p className="hero-stagger-2 font-body-lg text-base md:text-lg text-on-surface-variant max-w-xl leading-relaxed">
              Committed to providing consistent, customized, and qualitative assurance and advisory services. We merge rigorous ethical standards with modern technological efficiency to empower enterprises across Nepal.
            </p>

            {/* Pill CTA Buttons */}
            <div className="hero-stagger-3 flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <ThreeButton
                variant="primary"
                className="inline-flex items-center justify-center gap-2 rounded-full px-8 h-12 bg-secondary-container text-on-primary text-sm md:text-base font-medium shadow-[0_0_0_1px_rgba(0,0,0,0.05),inset_0_1px_1px_rgba(255,255,255,0.35),0_8px_20px_-4px_rgba(253,147,63,0.45)] hover:bg-secondary transition-[background-color,transform,box-shadow] group cursor-pointer"
                href="/contact"
                onClick={(e) => {
                  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                  e.preventDefault();
                  if (setCurrentPage) setCurrentPage('contact');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
              >
                <span>Get Started</span>
                <span className="material-symbols-outlined text-[18px] transition-transform group-hover:translate-x-1">
                  arrow_forward
                </span>
              </ThreeButton>
              <ThreeButton
                variant="glass"
                className="inline-flex items-center justify-center gap-2 rounded-full px-8 h-12 btn-3d-glass text-primary text-sm md:text-base font-medium cursor-pointer"
                href="/services"
                onClick={(e) => {
                  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                  e.preventDefault();
                  if (setCurrentPage) setCurrentPage('services');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
              >
                <span>View Services</span>
                <span className="material-symbols-outlined text-[18px]">expand_more</span>
              </ThreeButton>
            </div>
          </div>

          {/* ── Right Column — Interactive 3D Glass Audit & Ledger Model ── */}
          <div
            className="hero-stagger-3 lg:col-span-6 relative mt-space-lg lg:mt-0 perspective-stage"
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
          >
            <div
              className="preserve-3d relative transition-transform duration-300 ease-out"
              style={{
                transform: `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
              }}
            >
              {/* Back 3D Layer: Translucent Ledger Blueprint Plane */}
              <div
                aria-hidden="true"
                className="hidden sm:block absolute -inset-3 rounded-3xl glass-panel border border-primary/15 pointer-events-none"
                style={{ transform: 'translateZ(-32px) translate(12px, 14px)' }}
              >
                <div className="h-full w-full p-6 flex flex-col justify-between opacity-35">
                  <div className="flex justify-between text-[11px] font-mono text-primary">
                    <span>NSA / NFRS ASSURANCE</span>
                    <span>DR / CR BALANCED</span>
                  </div>
                  <div className="space-y-3">
                    <div className="h-px w-full bg-primary/20" />
                    <div className="h-px w-4/5 bg-primary/15" />
                    <div className="h-px w-3/5 bg-primary/15" />
                  </div>
                </div>
              </div>

              {/* Primary 3D Volumetric Dark Glass Card */}
              <div
                className="relative rounded-3xl glass-panel-dark text-white p-6 sm:p-8 lg:p-9 overflow-hidden"
                style={{ transform: 'translateZ(0px)' }}
              >
                {/* Specular glass reflection streak */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-24 -left-24 w-80 h-80 rounded-full bg-white/[0.08] blur-2xl"
                />

                {/* Top Ledger Bar */}
                <div className="relative flex items-center justify-between pb-4 mb-5 border-b border-white/15">
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-secondary-container text-[20px]">
                      account_balance
                    </span>
                    <span className="font-title-md text-sm text-white/90 font-medium">
                      Prashidhda &amp; Associates
                    </span>
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full bg-white/10 border border-white/15 text-xs text-white/85 font-medium">
                    Assurance &amp; Advisory
                  </span>
                </div>

                {/* 3 Metrics Grid */}
                <div className="relative grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/15 min-h-[290px] lg:min-h-[320px]">
                  {stats.map((stat, i) => (
                    <div
                      key={i}
                      className="flex flex-col justify-between py-5 md:py-2 px-0 md:px-5 first:pl-0 last:pr-0"
                    >
                      <div className="space-y-1.5">
                        <div
                          className="font-stat-display text-4xl lg:text-[42px] font-bold tracking-tight leading-none tabular-nums"
                          style={{ color: stat.color }}
                        >
                          {stat.number}
                        </div>
                        <div className="font-title-lg text-base lg:text-[18px] font-semibold text-white leading-snug">
                          {stat.label}
                        </div>
                      </div>
                      <p className="font-body-sm text-sm text-white/85 leading-relaxed mt-8 md:mt-0">
                        {stat.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>

      {/* Bottom Editorial Utility Bar (hero-2 style reference) */}
      <div className="hero-stagger-4 relative z-10 flex flex-col md:flex-row items-center justify-between w-full max-w-[1440px] mx-auto px-margin-sm md:px-margin lg:px-16 xl:px-24 pb-8 md:pb-10 gap-y-4 gap-x-6">
        <div className="flex items-center gap-2.5 text-on-surface-variant text-sm md:text-[15px] w-full md:w-auto justify-center md:justify-start">
          <span className="material-symbols-outlined text-secondary text-[19px] shrink-0">corporate_fare</span>
          <span>Serving BFIs, Development Sectors, IT, Energy &amp; Commercial Enterprises in Nepal</span>
        </div>

        <button
          type="button"
          onClick={handleScrollDown}
          className="inline-flex items-center gap-2 text-on-surface-variant hover:text-primary text-sm md:text-[15px] font-medium transition-colors cursor-pointer group shrink-0"
        >
          <span>Scroll to Discover</span>
          <span className="material-symbols-outlined text-[18px] transition-transform duration-300 group-hover:translate-y-1 motion-safe:animate-bounce">
            arrow_downward
          </span>
        </button>
      </div>
    </section>
  );
}
