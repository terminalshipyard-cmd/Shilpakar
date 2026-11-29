import { useState } from 'react';
import { openPositions } from '../data/openPositionsData';

export default function CareersPage({ setCurrentPage }) {
  const [selectedDept, setSelectedDept] = useState('All');

  const departments = ['All', ...new Set(openPositions.map((p) => p.department).filter(Boolean))];

  const filteredPositions =
    selectedDept === 'All'
      ? openPositions
      : openPositions.filter((p) => p.department === selectedDept);

  const buildApplyMailto = (jobTitle) => {
    const subject = encodeURIComponent(`Job Application: ${jobTitle}`);
    const body = encodeURIComponent(
      `Dear Hiring Team at Prashidhda & Associates,\n\nI would like to apply for the "${jobTitle}" position.\n\nPlease find my CV attached.\n\nBest regards,`
    );
    return `mailto:infocapna@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <div className="w-full">
      {/* ── Hero Section ── */}
      <section className="relative w-full ca-ledger-dark text-on-primary py-20 lg:py-24 overflow-hidden">
        <div className="relative w-full max-w-[1080px] mx-auto px-margin-sm md:px-margin lg:px-margin-lg text-center flex flex-col items-center">
          <span className="px-space-md py-1 rounded-full bg-white/10 border border-white/15 text-secondary-fixed-dim font-label-md text-label-md font-medium mb-space-md">
            Careers at Prashidhda &amp; Associates
          </span>
          <h1 className="font-display-lg text-4xl lg:text-[54px] font-semibold tracking-tight leading-tight mb-space-md">
            Open Positions
          </h1>
          <p className="font-body-lg text-body-lg text-on-primary-container max-w-2xl">
            Build your career in statutory audit, taxation, ERP advisory, and assurance with a team committed to integrity and professional growth.
          </p>
        </div>
      </section>

      {/* ── Positions List ── */}
      <section className="w-full py-space-xl lg:py-24">
        <div className="w-full max-w-[1160px] mx-auto px-margin-sm md:px-margin lg:px-margin-lg">
          {openPositions.length > 0 ? (
            <>
              {/* Department Filter */}
              {departments.length > 2 && (
                <div className="flex flex-wrap items-center gap-2 mb-space-xl">
                  {departments.map((dept) => {
                    const isActive = selectedDept === dept;
                    return (
                      <button
                        key={dept}
                        type="button"
                        onClick={() => setSelectedDept(dept)}
                        className={`px-4 py-2 rounded-xl font-label-md text-sm transition-colors cursor-pointer ${isActive
                          ? 'bg-primary text-on-primary font-semibold shadow-sm'
                          : 'glass-panel text-on-surface-variant hover:text-primary'
                          }`}
                      >
                        {dept}
                      </button>
                    );
                  })}
                </div>
              )}

              {/* Job Cards */}
              <div className="flex flex-col gap-space-lg">
                {filteredPositions.map((job) => (
                  <article
                    key={job.id}
                    className="glass-panel-strong card-3d-tilt rounded-3xl p-6 sm:p-8 lg:p-10 flex flex-col gap-space-md"
                  >
                    <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-space-md border-b border-primary/10 pb-space-md">
                      <div>
                        <div className="flex flex-wrap items-center gap-2 mb-2">
                          {job.department && (
                            <span className="px-3 py-1 rounded-full bg-primary/8 text-primary font-label-md text-xs font-medium">
                              {job.department}
                            </span>
                          )}
                          {job.type && (
                            <span className="px-3 py-1 rounded-full bg-secondary-container/20 text-secondary font-label-md text-xs font-medium">
                              {job.type}
                            </span>
                          )}
                        </div>
                        <h2 className="font-headline-lg text-2xl sm:text-3xl text-primary font-semibold tracking-tight">
                          {job.title}
                        </h2>
                        <div className="flex flex-wrap items-center gap-4 mt-2 text-sm text-on-surface-variant">
                          {job.location && (
                            <span className="inline-flex items-center gap-1">
                              <span className="material-symbols-outlined text-[16px] text-secondary">location_on</span>
                              {job.location}
                            </span>
                          )}
                          {job.experience && (
                            <span className="inline-flex items-center gap-1">
                              <span className="material-symbols-outlined text-[16px] text-secondary">work_history</span>
                              {job.experience}
                            </span>
                          )}
                          {job.deadline && (
                            <span className="inline-flex items-center gap-1">
                              <span className="material-symbols-outlined text-[16px] text-secondary">event</span>
                              {job.deadline}
                            </span>
                          )}
                        </div>
                      </div>

                      <a
                        href={buildApplyMailto(job.title)}
                        className="self-start inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-secondary-container text-on-primary font-title-md text-sm font-semibold btn-3d-primary hover:bg-secondary shrink-0 cursor-pointer"
                      >
                        <span>Apply Now</span>
                        <span className="material-symbols-outlined text-[18px]">send</span>
                      </a>
                    </div>

                    {job.summary && (
                      <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                        {job.summary}
                      </p>
                    )}

                    {(job.responsibilities?.length > 0 || job.requirements?.length > 0) && (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-space-lg pt-2">
                        {job.responsibilities?.length > 0 && (
                          <div>
                            <h3 className="font-title-md text-sm font-semibold text-primary mb-2">
                              Key Responsibilities
                            </h3>
                            <ul className="space-y-1.5 text-sm text-on-surface-variant">
                              {job.responsibilities.map((item, i) => (
                                <li key={i} className="flex items-start gap-2">
                                  <span className="material-symbols-outlined text-[16px] text-secondary mt-0.5 shrink-0">
                                    check_circle
                                  </span>
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}

                        {job.requirements?.length > 0 && (
                          <div>
                            <h3 className="font-title-md text-sm font-semibold text-primary mb-2">
                              Qualifications &amp; Requirements
                            </h3>
                            <ul className="space-y-1.5 text-sm text-on-surface-variant">
                              {job.requirements.map((item, i) => (
                                <li key={i} className="flex items-start gap-2">
                                  <span className="material-symbols-outlined text-[16px] text-primary mt-0.5 shrink-0">
                                    verified
                                  </span>
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    )}
                  </article>
                ))}
              </div>
            </>
          ) : (
            /* Empty State when no open positions are currently published */
            <div className="glass-panel-strong rounded-3xl p-10 sm:p-14 text-center flex flex-col items-center max-w-2xl mx-auto">
              <div className="w-16 h-16 rounded-2xl bg-primary/8 flex items-center justify-center mb-space-md">
                <span className="material-symbols-outlined text-[34px] text-primary">work_outline</span>
              </div>
              <h2 className="font-headline-lg text-2xl sm:text-3xl text-primary font-semibold mb-space-xs">
                No open positions right now
              </h2>
              <p className="font-body-md text-body-md text-on-surface-variant mb-space-lg max-w-lg leading-relaxed">
                We do not have any active openings listed at the moment. However, we always welcome CVs from Chartered Accountants, ACCAs, and semi-qualified professionals.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-space-md">
                <a
                  href={buildApplyMailto('General Application')}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-secondary-container text-on-primary font-title-md text-sm font-semibold btn-3d-primary hover:bg-secondary cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[18px]">mail</span>
                  <span>Send CV to info@capna.com.np</span>
                </a>
                <button
                  type="button"
                  onClick={() => {
                    if (setCurrentPage) {
                      setCurrentPage('contact');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }
                  }}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl btn-3d-glass text-primary font-title-md text-sm font-semibold cursor-pointer"
                >
                  <span>Contact Us</span>
                  <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
