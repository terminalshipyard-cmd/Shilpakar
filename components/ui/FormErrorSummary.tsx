'use client';

import { useEffect, useRef } from 'react';
import { AlertTriangle } from 'lucide-react';
import { FORMS_COPY } from '@/data/site';

export interface FormErrorItem {
  fieldId: string;
  message: string;
}

interface FormErrorSummaryProps {
  errors: FormErrorItem[];
}

export function FormErrorSummary({ errors }: FormErrorSummaryProps) {
  const summaryRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (errors.length > 0) {
      summaryRef.current?.focus();
    }
  }, [errors.length]);

  if (errors.length === 0) return null;

  return (
    <div
      ref={summaryRef}
      role="alert"
      aria-live="assertive"
      tabIndex={-1}
      className="rounded-sm border border-primary bg-surface p-4 flex flex-col gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
    >
      <div className="flex items-center gap-2 text-primary">
        <AlertTriangle className="w-4 h-4 shrink-0" aria-hidden="true" />
        <h2 className="font-label text-label-lg uppercase tracking-wider text-on-surface">
          {FORMS_COPY.errorSummaryTitle}
        </h2>
      </div>

      <ul className="list-disc pl-6 flex flex-col gap-1">
        {errors.map((err) => (
          <li
            key={`${err.fieldId}-${err.message}`}
            className="font-body text-body-sm text-on-surface"
          >
            <a
              href={`#${err.fieldId}`}
              onClick={(e) => {
                e.preventDefault();
                const target = document.getElementById(err.fieldId);
                target?.focus();
                target?.scrollIntoView({ behavior: 'smooth', block: 'center' });
              }}
              className="text-primary underline hover:text-primary-hover"
            >
              {err.message}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
