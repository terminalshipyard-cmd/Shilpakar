'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { AlertCircle, Loader2, MailCheck, RefreshCw, ShieldCheck } from 'lucide-react';
import { FORMS_COPY } from '@/data/site';
import {
  COUNTRY_OPTIONS,
  ENQUIRING_AS_OPTIONS,
  INTEREST_OPTIONS,
  LANGUAGE_OPTIONS,
  PHONE_CODE_OPTIONS,
  REPLY_METHOD_OPTIONS,
  TIMING_OPTIONS,
  TRADE_BUYER_TYPES,
  enquirySchema,
  type EnquiryFormValues,
} from '@/lib/schemas/forms';
import { FormField } from '../ui/FormField';
import { FormErrorSummary, type FormErrorItem } from '../ui/FormErrorSummary';

interface EnquiryFormProps {
  idPrefix: string;
  pieceSlug?: string;
  pieceName?: string;
  variant?: 'standalone' | 'panel';
  onSuccess?: () => void;
}

const INPUT_CLASS =
  'w-full rounded-sm border border-outline/60 bg-surface px-3 py-2 text-body-md text-on-surface placeholder:text-on-surface-muted focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary';

export function EnquiryForm({
  idPrefix,
  pieceSlug = '',
  pieceName = '',
  variant = 'standalone',
  onSuccess,
}: EnquiryFormProps) {
  const [submitState, setSubmitState] = useState<
    'idle' | 'submitting' | 'success' | 'error'
  >('idle');
  const [serverError, setServerError] = useState<string | null>(null);
  const [referenceId, setReferenceId] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    setError,
    reset,
    formState: { errors },
  } = useForm<EnquiryFormValues>({
    resolver: zodResolver(enquirySchema),
    defaultValues: {
      pieceSlug,
      pieceName,
      fullName: '',
      email: '',
      phoneCountryCode: '+1',
      phone: '',
      country: '',
      enquiringAs: 'individual',
      tradeOrganisation: '',
      tradeProjectScope: '',
      quantity: 1,
      deliveryCountry: 'United States',
      timing: 'No fixed date',
      interests: [],
      message: '',
      preferredReply: 'email',
      preferredLanguage: 'English',
      privacyConsent: false,
      newsOptIn: false,
      spamPlaceholder: false,
      website: '',
    },
  });

  const enquiringAs = watch('enquiringAs');
  const isTradeBuyer = TRADE_BUYER_TYPES.has(enquiringAs);
  const selectedInterests = watch('interests');
  const messageValue = watch('message') ?? '';
  const quantityValue = watch('quantity') ?? 1;
  const preferredReply = watch('preferredReply');

  const fieldId = (name: string) => `${idPrefix}-${name}`;

  const errorItems = useMemo<FormErrorItem[]>(() => {
    const orderedKeys: Array<keyof EnquiryFormValues> = [
      'fullName',
      'email',
      'phone',
      'country',
      'enquiringAs',
      'tradeOrganisation',
      'quantity',
      'deliveryCountry',
      'timing',
      'message',
      'privacyConsent',
      'spamPlaceholder',
    ];
    const items: FormErrorItem[] = [];
    for (const key of orderedKeys) {
      const err = errors[key];
      if (err?.message) {
        items.push({ fieldId: fieldId(key), message: String(err.message) });
      }
    }
    return items;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [errors, idPrefix]);

  const toggleInterest = (label: string) => {
    const next = selectedInterests.includes(label)
      ? selectedInterests.filter((item) => item !== label)
      : [...selectedInterests, label];
    setValue('interests', next, { shouldDirty: true });
  };

  const onSubmit = async (values: EnquiryFormValues) => {
    setSubmitState('submitting');
    setServerError(null);

    try {
      const response = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...values,
          pieceSlug,
          pieceName,
        }),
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
            if (messages?.[0]) {
              setError(key as keyof EnquiryFormValues, {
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
      onSuccess?.();
    } catch {
      setServerError(FORMS_COPY.retryErrorFallback);
      setSubmitState('error');
    }
  };

  const handleReset = () => {
    reset({
      pieceSlug,
      pieceName,
      fullName: '',
      email: '',
      phoneCountryCode: '+1',
      phone: '',
      country: '',
      enquiringAs: 'individual',
      tradeOrganisation: '',
      tradeProjectScope: '',
      quantity: 1,
      deliveryCountry: 'United States',
      timing: 'No fixed date',
      interests: [],
      message: '',
      preferredReply: 'email',
      preferredLanguage: 'English',
      privacyConsent: false,
      newsOptIn: false,
      spamPlaceholder: false,
      website: '',
    });
    setReferenceId(null);
    setServerError(null);
    setSubmitState('idle');
  };

  if (submitState === 'success') {
    return (
      <div
        role="status"
        aria-live="polite"
        className="py-10 px-4 flex flex-col items-center text-center gap-4"
      >
        <div className="w-14 h-14 rounded-full bg-surface-container border border-primary/50 flex items-center justify-center text-primary">
          <MailCheck className="w-7 h-7" aria-hidden="true" />
        </div>
        <h2 className="font-headline text-headline-md text-on-surface">
          {FORMS_COPY.enquiry.successTitle}
        </h2>
        {pieceName && (
          <p className="font-label text-label-md uppercase tracking-wider text-primary">
            {pieceName}
          </p>
        )}
        <p className="font-body text-body-md text-on-surface-muted max-w-md">
          {FORMS_COPY.enquiry.successBody}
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
          {FORMS_COPY.enquiry.sendAnotherLabel}
        </button>
      </div>
    );
  }

  const twoColClass =
    variant === 'panel'
      ? 'grid grid-cols-1 sm:grid-cols-2 gap-4'
      : 'grid grid-cols-1 md:grid-cols-2 gap-4';

  const threeColClass =
    variant === 'panel'
      ? 'grid grid-cols-1 sm:grid-cols-2 gap-4'
      : 'grid grid-cols-1 sm:grid-cols-3 gap-4';

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-6">
      {/* Honeypot anti-bot field (hidden from users and screen readers) */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor={fieldId('website')}>Leave this field blank</label>
        <input
          id={fieldId('website')}
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register('website')}
        />
      </div>

      {/* Send-failure alert with retry (preserves user inputs) */}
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

      {/* Accessible Error Summary with field jump links */}
      <FormErrorSummary errors={errorItems} />

      {/* A. About you */}
      <fieldset className="flex flex-col gap-3.5">
        <legend className="font-label text-label-md uppercase tracking-widest text-primary pb-1.5 border-b border-outline/30 w-full">
          A. About you
        </legend>

        <div className={twoColClass}>
          <FormField
            id={fieldId('fullName')}
            label="Full name"
            required
            error={errors.fullName?.message}
          >
            <input
              id={fieldId('fullName')}
              type="text"
              autoComplete="name"
              aria-invalid={Boolean(errors.fullName)}
              aria-describedby={
                errors.fullName ? `${fieldId('fullName')}-error` : undefined
              }
              className={INPUT_CLASS}
              {...register('fullName')}
            />
          </FormField>

          <FormField
            id={fieldId('email')}
            label="Email"
            required
            error={errors.email?.message}
          >
            <input
              id={fieldId('email')}
              type="email"
              autoComplete="email"
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? `${fieldId('email')}-error` : undefined}
              className={INPUT_CLASS}
              {...register('email')}
            />
          </FormField>
        </div>

        <div className={twoColClass}>
          <FormField
            id={fieldId('phone')}
            label="Phone or WhatsApp"
            optionalLabel={
              preferredReply === 'whatsapp' ? '(required for WhatsApp)' : '(optional)'
            }
            error={errors.phone?.message}
          >
            <div className="flex gap-2">
              <select
                aria-label="Country calling code"
                className="w-24 rounded-sm border border-outline/60 bg-surface px-2 py-2 text-body-sm text-on-surface tabular-nums focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary"
                {...register('phoneCountryCode')}
              >
                {PHONE_CODE_OPTIONS.map((code) => (
                  <option key={code} value={code}>
                    {code}
                  </option>
                ))}
              </select>
              <input
                id={fieldId('phone')}
                type="tel"
                autoComplete="tel-national"
                aria-invalid={Boolean(errors.phone)}
                aria-describedby={errors.phone ? `${fieldId('phone')}-error` : undefined}
                className={`${INPUT_CLASS} flex-1 tabular-nums`}
                {...register('phone')}
              />
            </div>
          </FormField>

          <FormField
            id={fieldId('country')}
            label="Country / region"
            required
            error={errors.country?.message}
          >
            <select
              id={fieldId('country')}
              autoComplete="country-name"
              aria-invalid={Boolean(errors.country)}
              aria-describedby={
                errors.country ? `${fieldId('country')}-error` : undefined
              }
              className={INPUT_CLASS}
              {...register('country')}
            >
              <option value="">Select country / region</option>
              {COUNTRY_OPTIONS.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </FormField>
        </div>
      </fieldset>

      {/* B. I am enquiring as */}
      <fieldset className="flex flex-col gap-3">
        <legend className="font-label text-label-md uppercase tracking-widest text-primary pb-1.5 border-b border-outline/30 w-full">
          B. I am enquiring as <span aria-hidden="true">*</span>
          <span className="sr-only">required</span>
        </legend>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {ENQUIRING_AS_OPTIONS.map((opt) => {
            const checked = enquiringAs === opt.value;
            return (
              <label
                key={opt.value}
                className={[
                  'flex items-center gap-2.5 p-2.5 rounded-sm border bg-surface cursor-pointer transition-colors duration-state-change',
                  checked ? 'border-primary' : 'border-outline/50 hover:border-outline',
                ].join(' ')}
              >
                <input
                  type="radio"
                  value={opt.value}
                  id={opt.value === 'individual' ? fieldId('enquiringAs') : undefined}
                  className="text-primary focus:ring-primary"
                  {...register('enquiringAs')}
                />
                <span className="font-body text-body-sm text-on-surface">
                  {opt.label}
                </span>
              </label>
            );
          })}
        </div>

        {/* Conditional Trade Fields */}
        {isTradeBuyer && (
          <div className="rounded-sm border border-outline/40 bg-surface p-4 flex flex-col gap-3">
            <p className="font-label text-label-sm uppercase tracking-wider text-primary">
              Trade &amp; Studio Details
            </p>
            <div className={twoColClass}>
              <FormField
                id={fieldId('tradeOrganisation')}
                label="Practice, gallery, or hospitality name"
                required
                error={errors.tradeOrganisation?.message}
              >
                <input
                  id={fieldId('tradeOrganisation')}
                  type="text"
                  autoComplete="organization"
                  aria-invalid={Boolean(errors.tradeOrganisation)}
                  aria-describedby={
                    errors.tradeOrganisation
                      ? `${fieldId('tradeOrganisation')}-error`
                      : undefined
                  }
                  className={INPUT_CLASS}
                  {...register('tradeOrganisation')}
                />
              </FormField>

              <FormField
                id={fieldId('tradeProjectScope')}
                label="Project or trade context"
                optionalLabel="(optional)"
              >
                <input
                  id={fieldId('tradeProjectScope')}
                  type="text"
                  placeholder="e.g. Residence lobby, exhibition, resale"
                  className={INPUT_CLASS}
                  {...register('tradeProjectScope')}
                />
              </FormField>
            </div>
          </div>
        )}
      </fieldset>

      {/* C. About the piece */}
      <fieldset className="flex flex-col gap-3.5">
        <legend className="font-label text-label-md uppercase tracking-widest text-primary pb-1.5 border-b border-outline/30 w-full">
          C. About the piece
        </legend>

        <div className={threeColClass}>
          <FormField
            id={fieldId('quantity')}
            label="Quantity"
            error={errors.quantity?.message}
          >
            <div className="inline-flex items-center border border-outline/60 rounded-sm bg-surface w-max">
              <button
                type="button"
                aria-label="Decrease quantity"
                onClick={() =>
                  setValue('quantity', Math.max(1, Number(quantityValue) - 1), {
                    shouldValidate: true,
                  })
                }
                className="w-10 h-10 flex items-center justify-center text-on-surface hover:bg-surface-container"
              >
                −
              </button>
              <input
                id={fieldId('quantity')}
                type="number"
                min={1}
                max={99}
                aria-invalid={Boolean(errors.quantity)}
                className="w-12 text-center border-0 bg-transparent text-body-md tabular-nums focus:ring-0"
                {...register('quantity', { valueAsNumber: true })}
              />
              <button
                type="button"
                aria-label="Increase quantity"
                onClick={() =>
                  setValue('quantity', Math.min(99, Number(quantityValue) + 1), {
                    shouldValidate: true,
                  })
                }
                className="w-10 h-10 flex items-center justify-center text-on-surface hover:bg-surface-container"
              >
                +
              </button>
            </div>
          </FormField>

          <FormField
            id={fieldId('deliveryCountry')}
            label="Delivery country"
            required
            error={errors.deliveryCountry?.message}
          >
            <select
              id={fieldId('deliveryCountry')}
              aria-invalid={Boolean(errors.deliveryCountry)}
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

          <FormField
            id={fieldId('timing')}
            label="When needed"
            error={errors.timing?.message}
          >
            <select
              id={fieldId('timing')}
              className={INPUT_CLASS}
              {...register('timing')}
            >
              {TIMING_OPTIONS.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </FormField>
        </div>

        <div className="flex flex-col gap-2">
          <span className="font-label text-label-md text-on-surface">
            I am interested in
          </span>
          <div className="flex flex-wrap gap-2">
            {INTEREST_OPTIONS.map((item) => {
              const checked = selectedInterests.includes(item);
              return (
                <label
                  key={item}
                  className={[
                    'inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-sm border bg-surface cursor-pointer transition-colors duration-state-change',
                    checked
                      ? 'border-primary bg-surface-container'
                      : 'border-outline/50 hover:border-outline',
                  ].join(' ')}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleInterest(item)}
                    className="rounded-xs text-primary focus:ring-primary"
                  />
                  <span className="font-body text-body-sm text-on-surface">{item}</span>
                </label>
              );
            })}
          </div>
        </div>
      </fieldset>

      {/* D. Your message */}
      <fieldset className="flex flex-col gap-3">
        <legend className="font-label text-label-md uppercase tracking-widest text-primary pb-1.5 border-b border-outline/30 w-full">
          D. Your message
        </legend>

        <FormField
          id={fieldId('message')}
          label="Message"
          optionalLabel="(optional)"
          error={errors.message?.message}
        >
          <textarea
            id={fieldId('message')}
            rows={3}
            maxLength={500}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={
              errors.message
                ? `${fieldId('message')}-error`
                : `${fieldId('message')}-counter`
            }
            className={INPUT_CLASS}
            {...register('message')}
          />
          <div
            id={`${fieldId('message')}-counter`}
            className="flex justify-between text-on-surface-muted"
          >
            <span className="font-body text-body-sm">
              Tell us anything that helps us prepare your quote
            </span>
            <span className="font-body text-body-sm tabular-nums">
              {messageValue.length} / 500
            </span>
          </div>
        </FormField>

        <div className={twoColClass}>
          <div className="flex flex-col gap-1.5">
            <span className="font-label text-label-md text-on-surface">
              Preferred way to reply
            </span>
            <div className="flex gap-4 pt-1">
              {REPLY_METHOD_OPTIONS.map((opt) => (
                <label
                  key={opt.value}
                  className="flex items-center gap-1.5 cursor-pointer"
                >
                  <input
                    type="radio"
                    value={opt.value}
                    className="text-primary focus:ring-primary"
                    {...register('preferredReply')}
                  />
                  <span className="font-body text-body-sm text-on-surface">
                    {opt.label}
                  </span>
                </label>
              ))}
            </div>
          </div>

          <FormField id={fieldId('preferredLanguage')} label="Preferred language">
            <select
              id={fieldId('preferredLanguage')}
              className={INPUT_CLASS}
              {...register('preferredLanguage')}
            >
              {LANGUAGE_OPTIONS.map((lang) => (
                <option key={lang} value={lang}>
                  {lang}
                </option>
              ))}
            </select>
          </FormField>
        </div>
      </fieldset>

      {/* E. Before you send */}
      <fieldset className="flex flex-col gap-3">
        <legend className="font-label text-label-md uppercase tracking-widest text-primary pb-1.5 border-b border-outline/30 w-full">
          E. Before you send
        </legend>

        <div className="flex flex-col gap-1">
          <label className="flex items-start gap-2.5 cursor-pointer">
            <input
              id={fieldId('privacyConsent')}
              type="checkbox"
              aria-invalid={Boolean(errors.privacyConsent)}
              aria-describedby={
                errors.privacyConsent ? `${fieldId('privacyConsent')}-error` : undefined
              }
              className="mt-1 rounded-xs text-primary border-outline focus:ring-2 focus:ring-primary"
              {...register('privacyConsent')}
            />
            <span className="font-body text-body-sm text-on-surface">
              I have read the{' '}
              <Link href="/privacy" className="text-primary underline">
                Privacy Notice
              </Link>{' '}
              and agree that Shilpakar may contact me about this enquiry.{' '}
              <span className="text-primary" aria-hidden="true">
                *
              </span>
              <span className="sr-only">required</span>
            </span>
          </label>
          {errors.privacyConsent?.message && (
            <p
              id={`${fieldId('privacyConsent')}-error`}
              role="alert"
              className="font-body text-body-sm text-primary flex items-center gap-1.5 pl-6"
            >
              <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{errors.privacyConsent.message}</span>
            </p>
          )}
        </div>

        <label className="flex items-start gap-2.5 cursor-pointer">
          <input
            type="checkbox"
            className="mt-1 rounded-xs text-primary border-outline focus:ring-2 focus:ring-primary"
            {...register('newsOptIn')}
          />
          <span className="font-body text-body-sm text-on-surface-muted">
            Send me occasional news about new pieces.
          </span>
        </label>

        {/* Clearly labelled spam-protection placeholder */}
        <div className="flex flex-col gap-1">
          <div className="rounded-sm border border-outline/50 bg-surface px-3.5 py-2.5 flex items-center justify-between gap-3">
            <label className="flex items-start gap-2.5 cursor-pointer">
              <input
                id={fieldId('spamPlaceholder')}
                type="checkbox"
                aria-invalid={Boolean(errors.spamPlaceholder)}
                aria-describedby={
                  errors.spamPlaceholder
                    ? `${fieldId('spamPlaceholder')}-error`
                    : undefined
                }
                className="mt-0.5 rounded-xs text-primary border-outline focus:ring-2 focus:ring-primary"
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
              id={`${fieldId('spamPlaceholder')}-error`}
              role="alert"
              className="font-body text-body-sm text-primary flex items-center gap-1.5"
            >
              <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{errors.spamPlaceholder.message}</span>
            </p>
          )}
        </div>
      </fieldset>

      <div className="pt-2 flex flex-col gap-2.5">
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
                : FORMS_COPY.enquiry.submitLabel}
            </span>
          </button>

          <Link
            href={
              pieceSlug
                ? `/commissions?piece=${encodeURIComponent(pieceSlug)}`
                : '/commissions'
            }
            className="font-label text-label-sm uppercase tracking-wider text-primary hover:underline"
          >
            {FORMS_COPY.enquiry.commissionLinkLabel}
          </Link>
        </div>

        <p className="font-body text-body-sm text-on-surface-muted">
          {FORMS_COPY.noChargeNote}
        </p>
        <p className="font-body text-body-sm text-on-surface-muted">
          {FORMS_COPY.responseTimeNote}
        </p>
      </div>
    </form>
  );
}
