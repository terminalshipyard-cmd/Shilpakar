import type { ReactNode } from 'react';
import { AlertCircle } from 'lucide-react';

interface FormFieldProps {
  id: string;
  label: string;
  required?: boolean;
  optionalLabel?: string;
  helperText?: string;
  error?: string;
  children: ReactNode;
}

export function FormField({
  id,
  label,
  required = false,
  optionalLabel,
  helperText,
  error,
  children,
}: FormFieldProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <label
        htmlFor={id}
        className="font-label text-label-md text-on-surface flex items-baseline gap-1.5"
      >
        <span>{label}</span>
        {required && (
          <>
            <span className="text-primary" aria-hidden="true">
              *
            </span>
            <span className="sr-only">required</span>
          </>
        )}
        {optionalLabel && (
          <span className="font-body text-body-sm text-on-surface-muted font-normal">
            {optionalLabel}
          </span>
        )}
      </label>

      {children}

      {helperText && !error && (
        <p id={`${id}-help`} className="font-body text-body-sm text-on-surface-muted">
          {helperText}
        </p>
      )}

      {error && (
        <p
          id={`${id}-error`}
          role="alert"
          className="font-body text-body-sm text-primary flex items-start gap-1.5"
        >
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
          <span>{error}</span>
        </p>
      )}
    </div>
  );
}
