import React from 'react';
import { Helmet } from 'react-helmet-async';

// Core values derived from the firm's Mission, Vision, and Ethics
const coreValues = [
  {
    icon: 'verified',
    title: 'Optimal Ethical Standards',
    description: 'We always give optimal consideration to our ethical standards, ensuring independence, transparency, and unquestioned integrity across all engagements.',
  },
  {
    icon: 'target',
    title: 'Customized & Qualitative Assurance',
    description: 'We are committed to providing consistent, customized, and qualitative assurance and advisory services tailored to our clients’ specific organizational needs.',
  },
  {
    icon: 'psychology',
    title: 'Professionalism & Efficiency',
    description: 'We continuously strive for the highest level of professionalism, procedural efficiency, and cutting-edge technological integration.',
  },
  {
    icon: 'school',
    title: 'Professional Development',
    description: 'Committed to advancing the quality of auditing, financial assurance, and professional human capital development across Nepal.',
  },
];

const credentials = [
  {
    label: 'Statutory Authority',
    value: 'Act of 1997',
    detail: 'Nepal Chartered Accountants Act & Regulations, 2004',
    icon: 'gavel',
  },
  {
    label: 'Revenue Compliance',
    value: 'VAT Registered',
    detail: 'Inland Revenue Office (IRO), Government of Nepal',
    icon: 'receipt_long',
  },
];

const LOCATION_MAP_URL = 'https://www.google.com/maps/search/?api=1&query=Arthabrikshya+Management+Nepal+Pvt.+Ltd.,Kathmandu';
const LOCATION_EMBED_URL = 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7065.49322844453!2d85.29933939757309!3d27.694225321449295!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39eb192ed11e2ea3%3A0x8a81678f89c9e148!2sArthabrikshya%20Management%20Nepal%20Pvt.%20Ltd.!5e0!3m2!1sen!2snp!4v1795933701302!5m2!1sen!2snp';

export default function AboutUsPage({ setCurrentPage }) {
  return (
    <div className="w-full">
      <Helmet>
        <title>About Us | Prashidhda &amp; Associates Chartered Accountants, Kathmandu</title>
        <meta
          name="description"
          content="Established under the Nepal Chartered Accountants Act, 1997 and merged in 2019 under Mr. Prashidhda Neupane, Prashidhda & Associates is a VAT-registered partnership firm in Kathmandu providing customized assurance and advisory services."
        />
        <link rel="canonical" href="https://www.capna.com.np/about" />
        <meta
          property="og:title"
          content="About Us | Prashidhda & Associates Chartered Accountants, Kathmandu"
        />
        <meta
          property="og:description"
          content="Established under the Nepal Chartered Accountants Act, 1997 and merged in 2019 under Mr. Prashidhda Neupane, Prashidhda & Associates is a VAT-registered partnership firm in Kathmandu providing customized assurance and advisory services."
        />
        <meta property="og:url" content="https://www.capna.com.np/about" />
      </Helmet>
      {/* ── Hero Section ── */}
      <section className="relative w-full ca-ledger-dark text-on-primary py-20 lg:py-28 overflow-hidden">
        <div className="relative w-full max-w-[1080px] mx-auto px-margin-sm md:px-margin lg:px-margin-lg text-center flex flex-col items-center">
          <span className="px-space-md py-1 rounded-full bg-white/10 border border-white/15 text-secondary-fixed-dim font-label-md text-label-md font-medium mb-space-md">
            Firm Profile &amp; Overview
          </span>
          <h1 className="font-display-lg text-4xl lg:text-[54px] font-bold tracking-tight leading-tight mb-space-lg">
            Prashidhda &amp; Associates, Chartered
          </h1>
          <p className="font-body-lg text-body-lg text-on-primary-container max-w-2xl">
            Established under the Nepal Chartered Accountants Act, 1997 — delivering consistent, customized, and qualitative assurance and advisory services across Nepal.
          </p>
        </div>
      </section>

      {/* ── Firm Profile & Legal Credentials ── */}
      <section className="w-full py-space-xl lg:py-24">
        <div className="w-full max-w-[1380px] mx-auto px-margin-sm md:px-margin lg:px-margin-lg">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">

            {/* Left Story Column */}
            <div className="lg:col-span-7 flex flex-col gap-space-md">
              <div className="flex items-center gap-space-xs text-secondary font-label-md text-label-md uppercase tracking-widest font-semibold">
                <span className="w-8 h-0.5 bg-secondary-container"></span>
                <span>Introduction</span>
              </div>
              <h2 className="font-headline-xl text-3xl lg:text-[40px] text-primary font-bold tracking-tight leading-tight">
                About the Firm
              </h2>

              <div className="space-y-space-md font-body-md text-body-md text-on-surface-variant leading-relaxed">
                <p>
                  <strong className="text-primary font-semibold">Prashidhda &amp; Associates, Chartered</strong> is a premier Chartered Accountancy firm established under the <span className="text-on-surface font-medium">Nepal Chartered Accountants Act, 1997</span> and <span className="text-on-surface font-medium">Nepal Chartered Accountant Regulations, 2004</span>.
                </p>
                <p>
                  The firm has been registered as a partnership firm under the joint leadership of <strong className="text-primary font-semibold">Mr. Prashidhda Neupane</strong>, Chartered Accountant.
                </p>
                <p>
                  The firm was merged in <strong className="text-primary font-semibold">2019</strong> with two predecessor firms established in 2018, consolidating deep technical competence, industry insight, and professional stewardship.
                </p>
                <p>
                  The firm is duly registered under VAT at the Inland Revenue Office, Government of Nepal.
                </p>
              </div>

              {/* Locate Us Banner & Embedded Map */}
              <div className="mt-space-md p-space-md rounded-2xl glass-panel flex flex-col gap-space-md">
                <div className="flex items-center justify-between gap-space-md flex-wrap sm:flex-nowrap">
                  <a
                    href={LOCATION_MAP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-space-sm group/loc"
                    title="Open location in Google Maps"
                  >
                    <div className="w-12 h-12 rounded-xl bg-secondary-container/20 text-secondary flex items-center justify-center shrink-0 group-hover/loc:bg-secondary-container group-hover/loc:text-on-primary transition-colors">
                      <span className="material-symbols-outlined text-[28px]">location_on</span>
                    </div>
                    <div>
                      <h3 className="font-title-md text-primary font-bold group-hover/loc:text-secondary transition-colors flex items-center gap-1.5">
                        <span>Office Headquarters</span>
                        <span className="material-symbols-outlined text-[16px] text-outline">open_in_new</span>
                      </h3>
                      <p className="font-body-sm text-body-sm text-on-surface-variant">Kathmandu, Bagmati Province, Nepal</p>
                    </div>
                  </a>
                  <a
                    href={LOCATION_MAP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-space-xs px-space-lg py-2.5 rounded-xl bg-secondary-container text-on-primary font-title-md text-body-md btn-3d-primary hover:bg-secondary shrink-0 cursor-pointer"
                  >
                    <span>Locate Us on Maps</span>
                    <span className="material-symbols-outlined text-[18px]">open_in_new</span>
                  </a>
                </div>

                <div className="w-full overflow-hidden rounded-xl border border-primary/10 bg-white/60">
                  <iframe
                    src={LOCATION_EMBED_URL}
                    title="Prashidhda & Associates Office Location"
                    className="w-full h-[260px] sm:h-[300px] border-0 block"
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="strict-origin-when-cross-origin"
                  />
                </div>
              </div>
            </div>

            {/* Right: Official Credentials Cards */}
            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-space-md">
              {credentials.map((cred, idx) => (
                <div
                  key={idx}
                  className="p-space-lg rounded-2xl glass-panel card-3d-tilt hover:border-secondary-container/50 flex items-start gap-space-md"
                >
                  <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-[26px]">{cred.icon}</span>
                  </div>
                  <div>
                    <span className="font-label-md text-xs text-secondary uppercase tracking-wider font-semibold block mb-0.5">
                      {cred.label}
                    </span>
                    <h3 className="font-headline-sm text-lg text-primary font-bold">
                      {cred.value}
                    </h3>
                    <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                      {cred.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* ── Mission, Vision & Ethics (3-Pillar Banner) ── */}
      <section className="w-full py-space-xl lg:py-24">
        <div className="w-full max-w-[1380px] mx-auto px-margin-sm md:px-margin lg:px-margin-lg">

          <div className="text-center mb-space-xl max-w-3xl mx-auto">
            <span className="px-space-md py-1 rounded-full glass-panel text-secondary font-label-md text-label-md font-medium mb-space-sm inline-block">
              Our Compass
            </span>
            <h2 className="font-headline-xl text-3xl lg:text-[40px] text-primary font-bold tracking-tight">
              Mission, Vision &amp; Ethics
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant mt-space-xs">
              The foundational pillars that steer our practice, client advisory, and professional commitments.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">

            {/* Mission Card */}
            <div className="flex flex-col justify-between p-space-xl rounded-2xl glass-panel-strong card-3d-tilt border-2 border-secondary-container/35 hover:border-secondary-container">
              <div>
                <div className="w-14 h-14 rounded-2xl bg-secondary-container/20 text-secondary flex items-center justify-center mb-space-md">
                  <span className="material-symbols-outlined text-[32px]">flag</span>
                </div>
                <span className="font-label-md text-xs text-secondary-container font-bold uppercase tracking-widest block mb-1">
                  Purpose &amp; Commitment
                </span>
                <h3 className="font-headline-sm text-2xl text-primary font-bold mb-space-sm">
                  Mission Statement
                </h3>
                <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                  &ldquo;We are committed to provide consistent, customized and qualitative assurance &amp; advisory services to our clients and always strive for highest level of professionalism, efficiency and technology.&rdquo;
                </p>
              </div>
              <div className="mt-space-lg pt-space-sm border-t border-outline-variant/20 flex items-center gap-2 text-secondary font-semibold text-xs uppercase tracking-wider">
                <span className="material-symbols-outlined text-[16px]">check_circle</span>
                <span>Customized Quality</span>
              </div>
            </div>

            {/* Vision Card */}
            <div className="flex flex-col justify-between p-space-xl rounded-2xl glass-panel-strong card-3d-tilt border-2 border-primary/20 hover:border-primary">
              <div>
                <div className="w-14 h-14 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-space-md">
                  <span className="material-symbols-outlined text-[32px]">visibility</span>
                </div>
                <span className="font-label-md text-xs text-primary font-bold uppercase tracking-widest block mb-1">
                  Strategic Horizon
                </span>
                <h3 className="font-headline-sm text-2xl text-primary font-bold mb-space-sm">
                  Vision
                </h3>
                <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                  &ldquo;Provide quality auditing, assurance and professional development services in Nepal.&rdquo;
                </p>
              </div>
              <div className="mt-space-lg pt-space-sm border-t border-outline-variant/20 flex items-center gap-2 text-primary font-semibold text-xs uppercase tracking-wider">
                <span className="material-symbols-outlined text-[16px]">check_circle</span>
                <span>National Leadership</span>
              </div>
            </div>

            {/* Ethics Card */}
            <div className="flex flex-col justify-between p-space-xl rounded-2xl glass-panel-strong card-3d-tilt border-2 border-secondary-container/35 hover:border-secondary-container">
              <div>
                <div className="w-14 h-14 rounded-2xl bg-secondary-container/20 text-secondary flex items-center justify-center mb-space-md">
                  <span className="material-symbols-outlined text-[32px]">balance</span>
                </div>
                <span className="font-label-md text-xs text-secondary-container font-bold uppercase tracking-widest block mb-1">
                  Non-Negotiable
                </span>
                <h3 className="font-headline-sm text-2xl text-primary font-bold mb-space-sm">
                  Ethics
                </h3>
                <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                  &ldquo;We, at Prashidhda &amp; Associates, always give optimal consideration to our ethical standards.&rdquo;
                </p>
              </div>
              <div className="mt-space-lg pt-space-sm border-t border-outline-variant/20 flex items-center gap-2 text-secondary font-semibold text-xs uppercase tracking-wider">
                <span className="material-symbols-outlined text-[16px]">check_circle</span>
                <span>Uncompromised Integrity</span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ── Core Values ── */}
      <section className="w-full py-space-xl lg:py-24">
        <div className="w-full max-w-[1380px] mx-auto px-margin-sm md:px-margin lg:px-margin-lg">
          <div className="text-center mb-space-xl">
            <span className="px-space-md py-1 rounded-full glass-panel text-secondary font-label-md text-label-md font-medium mb-space-sm inline-block">
              Guiding Principles
            </span>
            <h2 className="font-headline-xl text-3xl lg:text-[40px] text-primary font-bold tracking-tight mb-space-sm">
              Our Core Values
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant max-w-2xl mx-auto">
              How our mission, vision, and ethics translate into daily client advisory and professional execution.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter">
            {coreValues.map((value, idx) => (
              <div key={idx} className="glass-panel card-3d-tilt p-space-xl rounded-2xl flex flex-col items-start gap-space-sm">
                <div className="w-12 h-12 rounded-xl bg-secondary-container/20 flex items-center justify-center text-secondary mb-2">
                  <span className="material-symbols-outlined text-[28px]">{value.icon}</span>
                </div>
                <h3 className="font-headline-sm text-xl text-primary font-bold">{value.title}</h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

