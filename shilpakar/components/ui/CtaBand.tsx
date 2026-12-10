import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

interface CtaBandProps {
  eyebrow: string;
  headline: string;
  body: string;
  buttonLabel: string;
  buttonHref: string;
}

export function CtaBand({
  eyebrow,
  headline,
  body,
  buttonLabel,
  buttonHref,
}: CtaBandProps) {
  return (
    <section
      className="px-4 sm:px-8 py-10 sm:py-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 md:gap-8 text-on-primary"
      style={{ background: 'var(--gradient-cta)' }}
    >
      <div className="flex flex-col gap-2 max-w-xl">
        <span className="font-label text-label-md uppercase tracking-widest text-on-primary">
          {eyebrow}
        </span>
        <h2 className="font-headline text-headline-lg-mobile sm:text-headline-lg text-on-primary text-balance">
          {headline}
        </h2>
        <p className="font-body text-body-md text-on-primary text-pretty">{body}</p>
      </div>

      <Link
        href={buttonHref}
        className="inline-flex items-center gap-2 px-6 sm:px-7 py-3.5 rounded-sm bg-surface-container-low text-on-surface font-label text-label-lg uppercase tracking-widest hover:bg-surface transition-colors duration-state-change shrink-0"
      >
        <span>{buttonLabel}</span>
        <ArrowRight className="w-4 h-4 text-primary" aria-hidden="true" />
      </Link>
    </section>
  );
}
