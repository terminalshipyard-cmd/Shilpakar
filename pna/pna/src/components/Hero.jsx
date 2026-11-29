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
    label: 'Ethical Standards',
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

  return (
    <section className="relative w-full ca-ledger-bg overflow-hidden border-b border-primary/10">
      {/* Subtle architectural balance-sheet axis lines */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="max-w-[1380px] mx-auto h-full border-x border-primary/[0.04]" />
      </div>

      <div className="relative w-full max-w-[1380px] mx-auto px-margin-sm md:px-margin lg:px-margin-lg py-space-xl lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-center">

          {/* ── Left Column ─────────────────────────────────── */}
          <div className="lg:col-span-6 flex flex-col gap-space-md z-10">

            {/* Glass Trust Pill */}
            <div className="hero-stagger-1 inline-flex items-center gap-space-sm self-start px-space-md py-1.5 rounded-full glass-panel text-primary">
              <span className="material-symbols-outlined text-[16px] text-secondary">verified_user</span>
              <span className="font-label-md text-label-md font-medium text-primary">
                Chartered Accountancy firm — Nepal CA Act, 1997
              </span>
            </div>

            {/* Headline */}
            <h1 className="hero-stagger-2 font-display-lg text-display-lg text-primary tracking-tight leading-[1.08] break-words">
              <span className="sr-only">Prashidhda &amp; Associates — Chartered Accountants: </span>
              Trustworthy.<br />
              Experienced.<br />
              <span className="text-primary-container relative inline-block">
                Professional.
                <span className="absolute left-0 -bottom-1.5 w-full h-1 bg-secondary-container rounded-full" />
              </span>
            </h1>

            {/* Paragraph */}
            <p className="hero-stagger-3 font-body-lg text-body-lg text-on-surface-variant max-w-xl leading-relaxed">
              Committed to providing consistent, customized, and qualitative assurance and advisory services. We merge rigorous ethical standards with modern technological efficiency to empower enterprises across Nepal.
            </p>

            {/* CTA Buttons */}
            <div className="hero-stagger-4 flex flex-wrap items-center gap-space-md pt-space-xs">
              <ThreeButton
                variant="primary"
                className="inline-flex items-center gap-space-xs px-space-lg py-3.5 rounded-xl bg-secondary-container text-on-primary font-title-md text-title-md btn-3d-primary hover:bg-secondary group cursor-pointer"
                href="/contact"
                onClick={(e) => {
                  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                  e.preventDefault();
                  if (setCurrentPage) setCurrentPage('contact');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
              >
                <span>Get Started</span>
                <span className="material-symbols-outlined text-[20px] transition-transform group-hover:translate-x-1">
                  arrow_forward
                </span>
              </ThreeButton>
              <ThreeButton
                variant="glass"
                className="inline-flex items-center gap-space-xs px-space-lg py-3.5 rounded-xl btn-3d-glass text-primary font-title-md text-title-md cursor-pointer"
                href="/services"
                onClick={(e) => {
                  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                  e.preventDefault();
                  if (setCurrentPage) setCurrentPage('services');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
              >
                <span>View Services</span>
                <span className="material-symbols-outlined text-[20px]">expand_more</span>
              </ThreeButton>
            </div>

            {/* Client Proof */}
            <div className="pt-space-sm flex items-center gap-space-sm text-on-surface-variant font-body-sm text-body-sm">
              <span className="material-symbols-outlined text-secondary text-[20px]">corporate_fare</span>
              <span>Serving BFIs, Development Sectors, IT, Energy &amp; Commercial Enterprises in Nepal</span>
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
    </section>
  );
}
