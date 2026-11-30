import { useState } from 'react';

const SUBSCRIBED_STORAGE_KEY = 'pna_subscribed_emails';

function loadSubscribedEmails() {
  try {
    const raw = localStorage.getItem(SUBSCRIBED_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.filter((e) => typeof e === 'string') : [];
  } catch {
    return [];
  }
}

function saveSubscribedEmail(email) {
  try {
    const existing = loadSubscribedEmails();
    if (!existing.includes(email)) {
      localStorage.setItem(SUBSCRIBED_STORAGE_KEY, JSON.stringify([...existing, email]));
    }
  } catch {
    // Ignore storage errors in restricted/private environments
  }
}

export default function NewsletterSubscribe({
  heading = 'Stay Ahead on Nepal Tax & Regulatory Updates',
  subheading = 'Subscribe to receive our Budget & Finance Bill analyses, ICAN updates, and compliance alerts directly in your inbox.',
  placeholder = 'Enter your email address',
  buttonText = 'Subscribe',
  disclaimer = 'No spam. Only statutory updates, tax alerts, and firm newsletters. Unsubscribe anytime.',
}) {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle'); // idle | loading | success | error
  const [feedback, setFeedback] = useState('');
  const [subscribedEmails, setSubscribedEmails] = useState(() => loadSubscribedEmails());

  const normalizedEmail = email.trim().toLowerCase();
  const isAlreadySubscribed = Boolean(normalizedEmail && subscribedEmails.includes(normalizedEmail));

  function markSubscribed(targetEmail) {
    saveSubscribedEmail(targetEmail);
    setSubscribedEmails((prev) => (prev.includes(targetEmail) ? prev : [...prev, targetEmail]));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const trimmed = email.trim();
    const cleanEmail = trimmed.toLowerCase();
    if (!trimmed || subscribedEmails.includes(cleanEmail)) return;

    setStatus('loading');
    setFeedback('');

    // In Vite dev mode there is no serverless /api runtime — go straight to formsubmit fallback
    const isDev = import.meta.env.DEV;

    if (!isDev) {
      try {
        const controller = new AbortController();
        const timeout = setTimeout(() => controller.abort(), 8000);

        const res = await fetch('/api/subscribe', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email: trimmed }),
          signal: controller.signal,
        });
        clearTimeout(timeout);

        const contentType = res.headers.get('content-type') || '';
        if (contentType.includes('application/json')) {
          const data = await res.json();
          if (res.ok) {
            markSubscribed(cleanEmail);
            setStatus('success');
            setFeedback(data.message || 'Subscribed! Check your inbox for our latest newsletter.');
            return;
          }
          // Real API error — show it, don't fall through to formsubmit
          setStatus('error');
          setFeedback(data.error || 'Subscription failed. Please try again.');
          return;
        }
        // Non-JSON (unexpected) — fall through to formsubmit below
      } catch {
        // AbortError (timeout) or network error — fall through to formsubmit
      }
    }

    // Formsubmit.co fallback: works in dev + production when Resend is not configured
    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 10000);

      const fallbackRes = await fetch('https://formsubmit.co/ajax/infocapna@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          email: trimmed,
          name: 'Newsletter Subscriber',
          message: `Please add ${trimmed} to the Prashidhda & Associates newsletter mailing list.`,
          _subject: `New Newsletter Subscriber: ${trimmed}`,
          _template: 'table',
        }),
        signal: controller.signal,
      });
      clearTimeout(timeout);

      if (!fallbackRes.ok) throw new Error('Could not complete subscription. Please try again later.');

      markSubscribed(cleanEmail);
      setStatus('success');
      setFeedback('Subscribed! Your email has been registered — expect our next newsletter in your inbox.');
    } catch (err) {
      setStatus('error');
      setFeedback(
        err?.name === 'AbortError'
          ? 'Request timed out. Please check your connection and try again.'
          : err.message || 'Something went wrong. Please try again.'
      );
    }
  }

  return (
    <div className="bg-primary text-on-primary relative mx-auto w-full max-w-5xl overflow-hidden rounded-[2rem] px-6 py-14 text-center shadow-xl sm:rounded-[2.5rem] md:px-12 md:py-20 lg:py-24 mt-space-xl">
      {/* Concentric decorative rings — top left (newsletter-1 reference) */}
      <div className="pointer-events-none absolute top-0 left-0 opacity-20" aria-hidden="true">
        <div className="border-on-primary absolute top-0 left-0 h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2 rounded-full border-[1.5px] sm:h-[400px] sm:w-[400px]" />
        <div className="border-on-primary absolute top-0 left-0 h-[350px] w-[350px] -translate-x-1/2 -translate-y-1/2 rounded-full border-[1.5px] sm:h-[480px] sm:w-[480px]" />
        <div className="border-on-primary absolute top-0 left-0 h-[400px] w-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full border-[1.5px] sm:h-[560px] sm:w-[560px]" />
      </div>

      {/* Concentric decorative rings — bottom right */}
      <div className="pointer-events-none absolute right-0 bottom-0 opacity-20" aria-hidden="true">
        <div className="border-on-primary absolute right-0 bottom-0 h-[300px] w-[300px] translate-x-1/2 translate-y-1/2 rounded-full border-[1.5px] sm:h-[400px] sm:w-[400px]" />
        <div className="border-on-primary absolute right-0 bottom-0 h-[350px] w-[350px] translate-x-1/2 translate-y-1/2 rounded-full border-[1.5px] sm:h-[480px] sm:w-[480px]" />
        <div className="border-on-primary absolute right-0 bottom-0 h-[400px] w-[400px] translate-x-1/2 translate-y-1/2 rounded-full border-[1.5px] sm:h-[560px] sm:w-[560px]" />
      </div>

      <div className="relative z-10 mx-auto flex max-w-2xl flex-col items-center">
        <h2 className="mb-4 max-w-xl text-3xl leading-tight font-bold tracking-tight text-balance sm:text-4xl sm:leading-tight md:text-5xl md:leading-tight">
          {heading}
        </h2>

        {subheading && (
          <p className="mb-6 max-w-xl text-base text-on-primary-container text-balance opacity-90 sm:text-lg">
            {subheading}
          </p>
        )}

        <form
          onSubmit={handleSubmit}
          className="sm:bg-white mx-auto mt-6 mb-5 flex w-full flex-col items-center gap-3 shadow-lg sm:mt-8 sm:max-w-xl sm:flex-row sm:gap-0 sm:rounded-full sm:p-2"
        >
          <label htmlFor="newsletter-email" className="sr-only">
            Email address
          </label>
          <input
            id="newsletter-email"
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (status !== 'idle') {
                setStatus('idle');
                setFeedback('');
              }
            }}
            placeholder={placeholder}
            required
            disabled={status === 'loading'}
            className="text-primary bg-white placeholder:text-on-surface-variant/60 h-14 w-full rounded-full border-none px-6 text-base shadow-sm outline-none focus-visible:ring-2 focus-visible:ring-secondary-container sm:flex-1 sm:rounded-none sm:rounded-l-full sm:bg-transparent sm:shadow-none sm:focus-visible:ring-0"
          />
          <button
            type="submit"
            disabled={status === 'loading' || isAlreadySubscribed}
            className="h-14 w-full shrink-0 rounded-full bg-secondary-container hover:bg-secondary text-on-primary px-8 text-base font-semibold shadow-sm transition-[background-color,transform] hover:scale-[1.02] disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:scale-100 sm:w-auto sm:shadow-none cursor-pointer"
          >
            {status === 'loading'
              ? 'Subscribing...'
              : isAlreadySubscribed
                ? 'Subscribed'
                : buttonText}
          </button>
        </form>

        {(feedback || isAlreadySubscribed) && (
          <p
            role="status"
            className={`mb-2 text-sm font-medium px-4 py-2 rounded-full ${
              status === 'error'
                ? 'bg-red-500/20 text-red-100 border border-red-300/30'
                : 'bg-emerald-500/20 text-emerald-100 border border-emerald-300/30'
            }`}
          >
            {feedback || 'This email is already subscribed to our newsletter.'}
          </p>
        )}

        {disclaimer && (
          <p className="mx-auto mt-2 max-w-md text-center text-xs font-medium text-on-primary-container text-balance opacity-80 sm:text-sm">
            {disclaimer}
          </p>
        )}
      </div>
    </div>
  );
}
