import React from 'react';
import { Helmet } from 'react-helmet-async';

// LinkedIn SVG Icon Component
function LinkedInIcon({ className = "w-4 h-4 fill-current" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 8.76a1.64 1.64 0 1 0 0-3.28 1.64 1.64 0 0 0 0 3.28m1.4 9.74v-8.37H5.06v8.37h2.8z" />
    </svg>
  );
}

const getImageSrc = (image) => {
  if (!image) return null;
  if (image.startsWith('http') || image.startsWith('data:') || image.startsWith('/')) {
    return image;
  }
  return `/team/${image}`;
};

const teamMembers = [
  {
    name: 'Mr Prashidhda Neupane FCA,CPFA',
    role: 'Principal',
    image: '/team/prashidhdha.png',
    phone: '+977',
    email: 'prashidhda@gmail.com',
    linkedin: '',
    description: 'Mr. Neupane has professional experience of around 9 years in the field of audit, advisory, assurance engagements, accounting and has worked with many industries; mainly Banks & Financial Institutions, Development Sectors, Information Technology, Energy sector, Service Industry, Education Industry, Manufacturing & Retail Industries, Hospitality Companies, Governmental Organizations & so on. He qualified from the Institute of Chartered Accountants of Nepal from 2017. He also has been involved as a resource Personnel to many trainings organized by Banks & Financial Institutions, Development Organizations and Governmental Organizations and has keen interest in Public Finance.',
    icon: 'person'
  },
  {
    name: 'Mr Ujal Shrestha FCCA',
    role: 'Director',
    image: '/team/ujwal.png',
    phone: '',
    email: '',
    linkedin: '',
    description: 'Mr. Shrestha qualified as an ACCA member in 2019 and has around 6 years of professional experience working in various industries.',
    icon: 'person'
  },
  {
    name: 'Mr Bibek Gurung',
    role: 'Director',
    image: '/team/bibek.png',
    phone: '',
    email: '',
    linkedin: '',
    description: 'Mr. Gurung is a semi-qualified CA and has experience of around 8 years in the field of consulting and advisory.',
    icon: 'person'
  },
  {
    name: 'Mr Pawan Khatiwada ',
    role: 'Manager',
    image: '',
    phone: '',
    email: '',
    linkedin: '',
    description: 'Ms. Katwal is a Semi-Qualified CA and has experience of around 4 years in the field of consulting and advisory. She majors her experience in the development sector, BFIs and multinational companies.',
    icon: 'person'
  },
  {
    name: 'Team Member 5',
    role: '',
    image: '',
    phone: '',
    email: '',
    linkedin: '',
    description: '',
    icon: 'person'
  },
  {
    name: 'Team Member 6',
    role: '',
    image: '',
    email: '',
    linkedin: '',
    description: '',
    icon: 'person'
  },
];

export default function OurTeamPage({ setCurrentPage }) {
  return (
    <div className="w-full">
      <Helmet>
        <title>Our Team | Prashidhda &amp; Associates Chartered Accountants, Kathmandu</title>
        <meta
          name="description"
          content="Meet our Principal, Directors, and Manager — FCA/CPFA, ACCA, and semi-qualified CA professionals specializing in audit, assurance, consulting, advisory, BFIs, development sectors, and public finance."
        />
        <link rel="canonical" href="https://www.capna.com.np/team" />
        <meta
          property="og:title"
          content="Our Team | Prashidhda & Associates Chartered Accountants, Kathmandu"
        />
        <meta
          property="og:description"
          content="Meet our Principal, Directors, and Manager — FCA/CPFA, ACCA, and semi-qualified CA professionals specializing in audit, assurance, consulting, advisory, BFIs, development sectors, and public finance."
        />
        <meta property="og:url" content="https://www.capna.com.np/team" />
      </Helmet>
      {/* ── Hero Section ── */}
      <section className="relative w-full py-20 lg:py-24 overflow-hidden">
        <div className="relative w-full max-w-[1080px] mx-auto px-margin-sm md:px-margin lg:px-margin-lg text-center flex flex-col items-center">
          <span className="px-space-md py-1 rounded-full glass-panel text-secondary font-label-md text-label-md font-medium mb-space-md">
            Our people
          </span>
          <h1 className="font-display-lg text-4xl lg:text-[56px] text-primary font-bold tracking-tight leading-tight mb-space-lg">
            Meet the Minds Behind Your Financial Success
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl">
            Our multidisciplinary team of Chartered Accountants, tax attorneys, and forensic experts are dedicated to delivering precision, integrity, and proactive strategy.
          </p>
        </div>
      </section>

      {/* ── Team Roster ── */}
      <section className="w-full py-space-xl lg:py-24">
        <div className="w-full max-w-[1380px] mx-auto px-margin-sm md:px-margin lg:px-margin-lg">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
            {teamMembers.map((member, idx) => {
              const imgSrc = getImageSrc(member.image);

              return (
                <div
                  key={idx}
                  className="flex flex-col justify-between glass-panel card-3d-tilt rounded-2xl p-space-md hover:border-secondary-container/50 group"
                >
                  <div>
                    {/* Circular Photo / Avatar */}
                    <div className="w-40 h-40 sm:w-44 sm:h-44 aspect-square rounded-full mx-auto bg-surface-container-high overflow-hidden relative mb-space-md shadow-md ring-4 ring-secondary/10 group-hover:ring-secondary/40 transition-all duration-300">
                      {imgSrc ? (
                        <img
                          src={imgSrc}
                          alt={member.name}
                          className="w-full h-full rounded-full object-cover transition-transform duration-500 group-hover:scale-105"
                          onError={(e) => {
                            e.currentTarget.style.display = 'none';
                            if (e.currentTarget.nextElementSibling) {
                              e.currentTarget.nextElementSibling.classList.remove('hidden');
                              e.currentTarget.nextElementSibling.classList.add('flex');
                            }
                          }}
                        />
                      ) : null}

                      {/* Fallback placeholder when image is empty or fails to load */}
                      <div className={`w-full h-full rounded-full flex flex-col items-center justify-center bg-gradient-to-br from-surface-container-high via-surface-container to-surface-container-low text-primary p-4 text-center ${imgSrc ? 'hidden' : 'flex'}`}>
                        <div className="w-16 h-16 rounded-full bg-primary/10 border-2 border-primary/20 flex items-center justify-center mb-2 group-hover:scale-110 group-hover:border-secondary transition-all duration-300">
                          <span className="material-symbols-outlined text-[36px] text-primary">{member.icon || 'person'}</span>
                        </div>
                        <span className="font-label-md text-[10px] text-on-surface-variant/70 uppercase tracking-wider font-semibold">
                          Add Photo
                        </span>
                      </div>
                    </div>

                    {/* Member Name & Role (Centered) */}
                    <div className="text-center mb-space-sm">
                      <h3 className="font-headline-sm text-lg text-primary font-bold leading-tight">
                        {member.name}
                      </h3>
                      <div className="font-label-md text-xs text-secondary font-semibold uppercase tracking-wide mt-1">
                        {member.role}
                      </div>

                      {/* Circular Quick Action Buttons (LinkedIn, Phone, Email) */}
                      <div className="flex items-center justify-center gap-2 mt-3">
                        {/* LinkedIn */}
                        {member.linkedin ? (
                          <a
                            href={member.linkedin}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`LinkedIn profile of ${member.name}`}
                            className="w-8 h-8 rounded-full bg-surface-container-high text-on-surface-variant hover:text-white hover:bg-[#0077b5] flex items-center justify-center transition-colors shadow-sm"
                            title="LinkedIn Profile"
                          >
                            <LinkedInIcon className="w-3.5 h-3.5 fill-current" />
                          </a>
                        ) : (
                          <span
                            title="LinkedIn not added"
                            className="w-8 h-8 rounded-full bg-surface-container text-outline-variant/40 flex items-center justify-center cursor-not-allowed"
                          >
                            <LinkedInIcon className="w-3.5 h-3.5 fill-current" />
                          </span>
                        )}

                        {/* Email */}
                        {member.email ? (
                          <a
                            href={`mailto:${member.email}`}
                            aria-label={`Email ${member.name}`}
                            className="w-8 h-8 rounded-full bg-surface-container-high text-on-surface-variant hover:text-white hover:bg-primary flex items-center justify-center transition-colors shadow-sm"
                            title={`Email: ${member.email}`}
                          >
                            <span className="material-symbols-outlined text-[17px]">mail</span>
                          </a>
                        ) : (
                          <span
                            title="Email not added"
                            className="w-8 h-8 rounded-full bg-surface-container text-outline-variant/40 flex items-center justify-center cursor-not-allowed"
                          >
                            <span className="material-symbols-outlined text-[17px]">mail</span>
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Bio */}
                    <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed mb-4 text-justify sm:text-left">
                      {member.description}
                    </p>
                  </div>

                  {/* Direct Contact Links Footer */}
                  <div className="pt-3 border-t border-outline-variant/20 flex flex-col gap-1.5 text-xs">
                    {/* Email */}
                    {member.email ? (
                      <a
                        href={`mailto:${member.email}`}
                        className="inline-flex items-center gap-2 text-on-surface-variant hover:text-primary transition-colors"
                      >
                        <span className="material-symbols-outlined text-[16px] text-secondary shrink-0">mail</span>
                        <span className="font-medium truncate">{member.email}</span>
                      </a>
                    ) : (
                      <div className="inline-flex items-center gap-2 text-outline/50">
                        <span className="material-symbols-outlined text-[16px] shrink-0">mail</span>
                        <span className="italic truncate">No email added</span>
                      </div>
                    )}

                    {/* LinkedIn */}
                    {member.linkedin ? (
                      <a
                        href={member.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-on-surface-variant hover:text-[#0077b5] transition-colors"
                      >
                        <LinkedInIcon className="w-3.5 h-3.5 fill-[#0077b5] shrink-0" />
                        <span className="font-medium truncate">LinkedIn Profile</span>
                      </a>
                    ) : (
                      <div className="inline-flex items-center gap-2 text-outline/50">
                        <LinkedInIcon className="w-3.5 h-3.5 fill-outline/40 shrink-0" />
                        <span className="italic truncate">No LinkedIn added</span>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Join the Team CTA ── */}
      <section className="w-full ca-ledger-dark text-on-primary py-space-xl lg:py-24">
        <div className="w-full max-w-[800px] mx-auto px-margin-sm text-center flex flex-col items-center">
          <h2 className="font-headline-xl text-3xl lg:text-[40px] font-bold tracking-tight mb-space-sm">
            Join Our Growing Practice
          </h2>
          <p className="font-body-lg text-body-lg text-on-primary-container mb-space-lg">
            We are always looking for exceptional talent in audit, tax, and advisory. If you share our commitment to excellence, explore our career opportunities.
          </p>
          <a
            href="#open-positions"
            onClick={(e) => {
              e.preventDefault();
              if (setCurrentPage) {
                setCurrentPage('careers');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }
            }}
            className="inline-flex items-center gap-space-xs px-space-xl py-4 rounded-xl bg-secondary-container text-on-primary font-title-md text-title-md btn-3d-primary hover:bg-secondary cursor-pointer"
          >
            <span>View Open Positions</span>
            <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
          </a>
        </div>
      </section>
    </div>
  );
}

