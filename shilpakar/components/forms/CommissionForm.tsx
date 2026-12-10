'use client';

import { useMemo, useRef, useState, type ChangeEvent } from 'react';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  AlertCircle,
  Loader2,
  MailCheck,
  RefreshCw,
  ShieldCheck,
  Trash2,
  FileUp,
} from 'lucide-react';
import { FORMS_COPY } from '@/data/site';
import {
  COMMISSION_BUDGET_OPTIONS,
  COMMISSION_CATEGORY_OPTIONS,
  COMMISSION_MATERIAL_OPTIONS,
  COMMISSION_TIMELINE_OPTIONS,
  COUNTRY_OPTIONS,
  MAX_COMMISSION_FILES,
  commissionSchema,
  validateReferenceFiles,
  type CommissionFormValues,
} from '@/lib/schemas/forms';
import { FormField } from '../ui/FormField';
import { FormErrorSummary, type FormErrorItem } from '../ui/FormErrorSummary';

interface CommissionFormProps {
  initialPieceSlug?: string;
}

const INPUT_CLASS =
  'w-full rounded-sm border border-outline/50 bg-surface px-3 py-2 text-body-md text-on-surface placeholder:text-on-surface-muted focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary';

export function CommissionForm({ initialPieceSlug = '' }: CommissionFormProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [fileError, setFileError] = useState<string | null>(null);
  const [submitState, setSubmitState] = useState<
    'idle' | 'submitting' | 'success' | 'error'
  >('idle');
  const [serverError, setServerError] = useState<string | null>(null);
  const [referenceId, setReferenceId] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    setError,
    reset,
    formState: { errors },
  } = useForm<CommissionFormValues>({
    resolver: zodResolver(commissionSchema),
    defaultValues: {
      pieceSlug: initialPieceSlug,
      fullName: '',
      email: '',
      organisation: '',
      category: COMMISSION_CATEGORY_OPTIONS[0],
      preferredMaterial: COMMISSION_MATERIAL_OPTIONS[0],
      approximateDimensions: '',
      quantity: 1,
      timeline: COMMISSION_TIMELINE_OPTIONS[0],
      budgetRange: COMMISSION_BUDGET_OPTIONS[0],
      deliveryCountry: COUNTRY_OPTIONS[0],
      notes: initialPieceSlug ? `Custom variation reference: ${initialPieceSlug}` : '',
      privacyConsent: false,
      spamPlaceholder: false,
      website: '',
    },
  });

  const errorItems = useMemo<FormErrorItem[]>(() => {
    const orderedKeys: Array<keyof CommissionFormValues> = [
      'fullName',
      'email',
      'organisation',
      'category',
      'preferredMaterial',
      'approximateDimensions',
      'quantity',
      'timeline',
      'budgetRange',
      'deliveryCountry',
      'notes',
      'privacyConsent',
      'spamPlaceholder',
    ];
    const items: FormErrorItem[] = [];
    for (const key of orderedKeys) {
      const err = errors[key];
      if (err?.message) {
        items.push({ fieldId: `comm-${key}`, message: String(err.message) });
      }
    }
    if (fileError) {
      items.push({ fieldId: 'comm-referenceImages', message: fileError });
    }
    return items;
  }, [errors, fileError]);

  const handleFilesSelected = (event: ChangeEvent<HTMLInputElement>) => {
    const incoming = Array.from(event.target.files ?? []);
    if (incoming.length === 0) return;

    const combined = [...selectedFiles, ...incoming];
    const err = validateReferenceFiles(
      combined.map((f) => ({ name: f.name, type: f.type, size: f.size })),
    );

    if (err) {
      setFileError(err);
    } else {
      setFileError(null);
      setSelectedFiles(combined);
    }

    // Reset input value so re-selecting the same file works after removal
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const removeFile = (index: number) => {
    const next = selectedFiles.filter((_, idx) => idx !== index);
    setSelectedFiles(next);
    const err = validateReferenceFiles(
      next.map((f) => ({ name: f.name, type: f.type, size: f.size })),
    );
    setFileError(err);
  };

  const onSubmit = async (values: CommissionFormValues) => {
    const currentFileError = validateReferenceFiles(
      selectedFiles.map((f) => ({ name: f.name, type: f.type, size: f.size })),
    );
    if (currentFileError) {
      setFileError(currentFileError);
      return;
    }

    setSubmitState('submitting');
    setServerError(null);

    try {
      const fd = new FormData();
      fd.set('pieceSlug', values.pieceSlug);
      fd.set('fullName', values.fullName);
      fd.set('email', values.email);
      fd.set('organisation', values.organisation);
      fd.set('category', values.category);
      fd.set('preferredMaterial', values.preferredMaterial);
      fd.set('approximateDimensions', values.approximateDimensions);
      fd.set('quantity', String(values.quantity));
      fd.set('timeline', values.timeline);
      fd.set('budgetRange', values.budgetRange);
      fd.set('deliveryCountry', values.deliveryCountry);
      fd.set('notes', values.notes);
      fd.set('privacyConsent', String(values.privacyConsent));
      fd.set('spamPlaceholder', String(values.spamPlaceholder));
      fd.set('website', values.website);
      for (const file of selectedFiles) {
        fd.append('referenceImages', file);
      }

      const response = await fetch('/api/commission', {
        method: 'POST',
        body: fd,
      });

      const payload = (await response.json()) as {
        ok?: boolean;
        referenceId?: string;
        error?: string;
        fieldErrors?: Record<string, string[]>;
      };

      if (!response.ok || !payload.ok) {
        if (payload.fieldErrors) {
          for (const [key, messages] of Object.entries(payload.fieldErrors)) {
            if (!messages?.[0]) continue;
            if (key === 'referenceImages') {
              setFileError(messages[0]);
            } else {
              setError(key as keyof CommissionFormValues, {
                type: 'server',
                message: messages[0],
              });
            }
          }
        }
        setServerError(payload.error || FORMS_COPY.retryErrorFallback);
        setSubmitState('error');
        return;
      }

      setReferenceId(payload.referenceId ?? null);
      setSubmitState('success');
    } catch {
      setServerError(FORMS_COPY.retryErrorFallback);
      setSubmitState('error');
    }
  };

  const handleReset = () => {
    reset();
    setSelectedFiles([]);
    setFileError(null);
    setServerError(null);
    setReferenceId(null);
    setSubmitState('idle');
  };

  if (submitState === 'success') {
    return (
      <div
        role="status"
        aria-live="polite"
        className="py-12 px-4 flex flex-col items-center text-center gap-4"
      >
        <div className="w-14 h-14 rounded-full bg-surface-container border border-primary/50 flex items-center justify-center text-primary">
          <MailCheck className="w-7 h-7" aria-hidden="true" />
        </div>
        <h2 className="font-headline text-headline-md text-on-surface">
          {FORMS_COPY.commission.successTitle}
        </h2>
        <p className="font-body text-body-md text-on-surface-muted max-w-md">
          {FORMS_COPY.commission.successBody}
        </p>
        {referenceId && (
          <p className="font-body text-body-sm text-on-surface-muted tabular-nums">
            Preview reference: <strong className="text-on-surface">{referenceId}</strong>
          </p>
        )}
        <button
          type="button"
          onClick={handleReset}
          className="mt-2 px-5 py-2.5 rounded-sm border border-outline font-label text-label-md uppercase tracking-wider text-on-surface hover:bg-surface-container transition-colors duration-state-change"
        >
          {FORMS_COPY.commission.sendAnotherLabel}
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-6">
      <div className="pb-3 border-b border-outline/40 flex flex-wrap items-center justify-between gap-2">
        <h2 className="font-title text-title-lg text-on-surface">
          {FORMS_COPY.commission.formTitle}
        </h2>
        <span className="font-label text-label-sm uppercase tracking-wider text-on-surface-muted">
          {FORMS_COPY.commission.formBadge}
        </span>
      </div>

      {/* Honeypot anti-bot field */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="comm-website">Leave this field blank</label>
        <input
          id="comm-website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register('website')}
        />
      </div>

      {submitState === 'error' && serverError && (
        <div
          role="alert"
          className="rounded-sm border border-primary bg-surface p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
        >
          <div className="flex items-start gap-2.5">
            <AlertCircle
              className="w-5 h-5 text-primary shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <div>
              <p className="font-label text-label-md text-on-surface">
                {FORMS_COPY.retryErrorTitle}
              </p>
              <p className="font-body text-body-sm text-on-surface-muted">
                {serverError}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={handleSubmit(onSubmit)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-sm border border-outline bg-surface-container-low font-label text-label-sm uppercase tracking-wider text-on-surface hover:bg-surface-container shrink-0"
          >
            <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{FORMS_COPY.retryButtonLabel}</span>
          </button>
        </div>
      )}

      <FormErrorSummary errors={errorItems} />

      {/* 1. Your details */}
      <fieldset className="flex flex-col gap-3.5">
        <legend className="font-label text-label-md uppercase tracking-widest text-primary pb-1.5 border-b border-outline/30 w-full">
          1. Your details
        </legend>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FormField
            id="comm-fullName"
            label="Full name"
            required
            error={errors.fullName?.message}
          >
            <input
              id="comm-fullName"
              type="text"
              autoComplete="name"
              placeholder="e.g. Elena Rostova"
              aria-invalid={Boolean(errors.fullName)}
              aria-describedby={errors.fullName ? 'comm-fullName-error' : undefined}
              className={INPUT_CLASS}
              {...register('fullName')}
            />
          </FormField>

          <FormField
            id="comm-email"
            label="Email address"
            required
            error={errors.email?.message}
          >
            <input
              id="comm-email"
              type="email"
              autoComplete="email"
              placeholder="name@studio.example"
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? 'comm-email-error' : undefined}
              className={INPUT_CLASS}
              {...register('email')}
            />
          </FormField>
        </div>

        <FormField
          id="comm-organisation"
          label="Practice, gallery, or hotel"
          optionalLabel="(optional)"
          error={errors.organisation?.message}
        >
          <input
            id="comm-organisation"
            type="text"
            autoComplete="organization"
            placeholder="Studio or organisation name"
            className={INPUT_CLASS}
            {...register('organisation')}
          />
        </FormField>
      </fieldset>

      {/* 2. What you want made */}
      <fieldset className="flex flex-col gap-3.5 pt-2">
        <legend className="font-label text-label-md uppercase tracking-widest text-primary pb-1.5 border-b border-outline/30 w-full">
          2. What you want made
        </legend>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FormField
            id="comm-category"
            label="Category"
            required
            error={errors.category?.message}
          >
            <select id="comm-category" className={INPUT_CLASS} {...register('category')}>
              {COMMISSION_CATEGORY_OPTIONS.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </FormField>

          <FormField
            id="comm-preferredMaterial"
            label="Preferred material"
            error={errors.preferredMaterial?.message}
          >
            <select
              id="comm-preferredMaterial"
              className={INPUT_CLASS}
              {...register('preferredMaterial')}
            >
              {COMMISSION_MATERIAL_OPTIONS.map((m) => (
                <option key={m} value={m}>
                  {m}
                </option>
              ))}
            </select>
          </FormField>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FormField
            id="comm-approximateDimensions"
            label="Approximate dimensions"
            optionalLabel="(optional)"
            error={errors.approximateDimensions?.message}
          >
            <input
              id="comm-approximateDimensions"
              type="text"
              placeholder="e.g. 60 × 40 × 25 cm"
              className={INPUT_CLASS}
              {...register('approximateDimensions')}
            />
          </FormField>

          <FormField id="comm-quantity" label="Quantity" error={errors.quantity?.message}>
            <input
              id="comm-quantity"
              type="number"
              min={1}
              max={99}
              aria-invalid={Boolean(errors.quantity)}
              className={`${INPUT_CLASS} tabular-nums`}
              {...register('quantity', { valueAsNumber: true })}
            />
          </FormField>
        </div>

        {/* Reference Image Upload (keyboard accessible via sr-only input) */}
        <FormField
          id="comm-referenceImages"
          label="Reference images"
          optionalLabel="(optional · JPG, PNG, WebP)"
          helperText={`Attached: ${selectedFiles.length} / ${MAX_COMMISSION_FILES}`}
          error={fileError ?? undefined}
        >
          <label
            htmlFor="comm-referenceImages"
            className="cursor-pointer rounded-sm border border-dashed border-outline bg-surface/80 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:border-primary focus-within:ring-2 focus-within:ring-primary transition-colors duration-state-change"
          >
            <div className="flex items-center gap-3">
              <FileUp className="w-5 h-5 text-primary shrink-0" aria-hidden="true" />
              <span className="font-body text-body-sm text-on-surface-muted">
                {FORMS_COPY.commission.uploadHelp}
              </span>
            </div>
            <span className="font-label text-label-sm uppercase tracking-wider px-2.5 py-1 rounded-xs border border-outline/50 text-on-surface w-max shrink-0">
              Choose files
            </span>
            <input
              ref={fileInputRef}
              id="comm-referenceImages"
              type="file"
              multiple
              accept="image/jpeg,image/png,image/webp,.jpg,.jpeg,.png,.webp"
              onChange={handleFilesSelected}
              className="sr-only"
            />
          </label>

          {selectedFiles.length > 0 && (
            <ul className="mt-2 flex flex-col gap-1.5">
              {selectedFiles.map((file, idx) => (
                <li
                  key={`${file.name}-${idx}`}
                  className="flex items-center justify-between gap-3 px-3 py-1.5 rounded-xs border border-outline/40 bg-surface text-body-sm"
                >
                  <span className="text-on-surface truncate">
                    {file.name}{' '}
                    <span className="text-on-surface-muted tabular-nums">
                      ({(file.size / (1024 * 1024)).toFixed(2)} MB)
                    </span>
                  </span>
                  <button
                    type="button"
                    aria-label={`Remove ${file.name}`}
                    onClick={() => removeFile(idx)}
                    className="p-1 text-on-surface-muted hover:text-primary"
                  >
                    <Trash2 className="w-4 h-4" aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </FormField>
      </fieldset>

      {/* 3. Timeline, budget & delivery */}
      <fieldset className="flex flex-col gap-3.5 pt-2">
        <legend className="font-label text-label-md uppercase tracking-widest text-primary pb-1.5 border-b border-outline/30 w-full">
          3. Timeline, budget &amp; delivery
        </legend>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <FormField
            id="comm-timeline"
            label="Target timeline"
            error={errors.timeline?.message}
          >
            <select id="comm-timeline" className={INPUT_CLASS} {...register('timeline')}>
              {COMMISSION_TIMELINE_OPTIONS.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </FormField>

          <FormField
            id="comm-budgetRange"
            label="Budget range (USD)"
            error={errors.budgetRange?.message}
          >
            <select
              id="comm-budgetRange"
              className={`${INPUT_CLASS} tabular-nums`}
              {...register('budgetRange')}
            >
              {COMMISSION_BUDGET_OPTIONS.map((b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
            </select>
          </FormField>

          <FormField
            id="comm-deliveryCountry"
            label="Delivery country"
            error={errors.deliveryCountry?.message}
          >
            <select
              id="comm-deliveryCountry"
              className={INPUT_CLASS}
              {...register('deliveryCountry')}
            >
              {COUNTRY_OPTIONS.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </FormField>
        </div>

        <FormField
          id="comm-notes"
          label="Project notes"
          optionalLabel="(optional)"
          error={errors.notes?.message}
        >
          <textarea
            id="comm-notes"
            rows={3}
            maxLength={1000}
            placeholder="Tell us about placement, finish preferences, or architectural context..."
            className={INPUT_CLASS}
            {...register('notes')}
          />
        </FormField>
      </fieldset>

      {/* 4. Consent & submit */}
      <fieldset className="flex flex-col gap-4 pt-2">
        <legend className="sr-only">Consent and verification</legend>

        <div className="flex flex-col gap-1">
          <label className="flex items-start gap-2.5 cursor-pointer">
            <input
              id="comm-privacyConsent"
              type="checkbox"
              aria-invalid={Boolean(errors.privacyConsent)}
              aria-describedby={
                errors.privacyConsent ? 'comm-privacyConsent-error' : undefined
              }
              className="mt-1 rounded-xs text-primary focus:ring-primary border-outline"
              {...register('privacyConsent')}
            />
            <span className="font-body text-body-sm text-on-surface-muted">
              I have read the{' '}
              <Link href="/privacy" className="text-primary underline">
                Privacy Notice
              </Link>{' '}
              and agree to Shilpakar using these details to prepare a written commission
              quote.{' '}
              <span className="text-primary" aria-hidden="true">
                *
              </span>
              <span className="sr-only">required</span>
            </span>
          </label>
          {errors.privacyConsent?.message && (
            <p
              id="comm-privacyConsent-error"
              role="alert"
              className="font-body text-body-sm text-primary flex items-center gap-1.5 pl-6"
            >
              <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{errors.privacyConsent.message}</span>
            </p>
          )}
        </div>

        <div className="flex flex-col gap-1">
          <div className="rounded-xs border border-outline/50 bg-surface px-4 py-3 flex items-center justify-between gap-4">
            <label className="flex items-start gap-3 cursor-pointer">
              <input
                id="comm-spamPlaceholder"
                type="checkbox"
                aria-invalid={Boolean(errors.spamPlaceholder)}
                aria-describedby={
                  errors.spamPlaceholder ? 'comm-spamPlaceholder-error' : undefined
                }
                className="mt-0.5 rounded-xs text-primary focus:ring-primary border-outline"
                {...register('spamPlaceholder')}
              />
              <span className="font-body text-body-sm text-on-surface">
                {FORMS_COPY.spamPlaceholderLabel}
              </span>
            </label>
            <ShieldCheck
              className="w-5 h-5 text-on-surface-muted shrink-0"
              aria-hidden="true"
            />
          </div>
          {errors.spamPlaceholder?.message && (
            <p
              id="comm-spamPlaceholder-error"
              role="alert"
              className="font-body text-body-sm text-primary flex items-center gap-1.5"
            >
              <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{errors.spamPlaceholder.message}</span>
            </p>
          )}
        </div>

        <div className="flex flex-col gap-2 pt-1">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <button
              type="submit"
              disabled={submitState === 'submitting'}
              className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded-sm text-on-primary font-label text-label-lg uppercase tracking-widest transition-opacity duration-state-change hover:opacity-90 disabled:opacity-60 disabled:cursor-not-allowed"
              style={{ background: 'var(--gradient-cta)' }}
            >
              {submitState === 'submitting' && (
                <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
              )}
              <span>
                {submitState === 'submitting'
                  ? FORMS_COPY.submittingLabel
                  : FORMS_COPY.commission.submitLabel}
              </span>
            </button>

            <span className="font-body text-body-sm text-on-surface-muted">
              {FORMS_COPY.commission.noDepositNote}
            </span>
          </div>

          <p className="font-body text-body-sm text-on-surface-muted">
            {FORMS_COPY.noChargeNote}
          </p>
        </div>
      </fieldset>
    </form>
  );
}
