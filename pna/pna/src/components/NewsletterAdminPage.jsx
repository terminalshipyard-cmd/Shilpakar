import { useState } from 'react';
import { Helmet } from 'react-helmet-async';

export default function NewsletterAdminPage() {
  const [adminSecret, setAdminSecret] = useState('');
  const [subject, setSubject] = useState(
    'Highlights on Budget & Finance Bill Amendments — FY 2083/84'
  );
  const [summary, setSummary] = useState(
    'A comparative 25-page guide summarizing key changes in the Finance Bill, 2083 — covering revised individual income tax slabs, IT sector sweat equity exemptions, transfer pricing & Safe Harbour rules, securities and land/building capital gains rates, VAT Act amendments, and penalty waivers for non-compliers.'
  );
  const [pdfPath, setPdfPath] = useState(
    '/newsletters/budget-finance-bill-highlights-fy-2083-84.pdf'
  );
  const [testEmail, setTestEmail] = useState('');
  const [status, setStatus] = useState('idle');
  const [resultMsg, setResultMsg] = useState('');

  async function handleDispatch(e, isTest = false) {
    e.preventDefault();
    setStatus('sending');
    setResultMsg('');

    try {
      const res = await fetch('/api/send-newsletter', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-admin-secret': adminSecret,
        },
        body: JSON.stringify({
          subject,
          summary,
          pdfPath,
          testEmail: isTest ? testEmail : '',
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Dispatch failed');
      }
      setStatus('success');
      setResultMsg(data.message || 'Newsletter dispatched successfully.');
    } catch (err) {
      setStatus('error');
      setResultMsg(err.message || 'Could not dispatch newsletter.');
    }
  }

  return (
    <section className="w-full py-space-xl lg:py-24">
      <Helmet>
        <title>Newsletter Dispatch | Prashidhda &amp; Associates</title>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>

      <div className="w-full max-w-3xl mx-auto px-margin-sm md:px-margin">
        <div className="glass-panel-strong rounded-3xl p-6 sm:p-10">
          <h1 className="font-headline-xl text-2xl sm:text-3xl text-primary font-bold mb-2">
            Newsletter Dispatch Console
          </h1>
          <p className="font-body-md text-on-surface-variant mb-6">
            Send a newsletter email directly to all active subscribers in your Resend audience, or send a test email first.
          </p>

          <form onSubmit={(e) => handleDispatch(e, false)} className="flex flex-col gap-4">
            <div>
              <label className="block text-sm font-medium text-primary mb-1" htmlFor="admin-secret">
                Admin Secret (`NEWSLETTER_ADMIN_SECRET`)
              </label>
              <input
                id="admin-secret"
                type="password"
                required
                value={adminSecret}
                onChange={(e) => setAdminSecret(e.target.value)}
                placeholder="Enter admin secret"
                className="w-full px-4 py-3 rounded-xl border border-primary/20 bg-white text-primary"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-primary mb-1" htmlFor="nl-subject">
                Email Subject
              </label>
              <input
                id="nl-subject"
                type="text"
                required
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-primary/20 bg-white text-primary"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-primary mb-1" htmlFor="nl-summary">
                Summary / Message Body
              </label>
              <textarea
                id="nl-summary"
                rows={4}
                required
                value={summary}
                onChange={(e) => setSummary(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-primary/20 bg-white text-primary"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-primary mb-1" htmlFor="nl-pdf">
                Newsletter PDF Path or URL
              </label>
              <input
                id="nl-pdf"
                type="text"
                required
                value={pdfPath}
                onChange={(e) => setPdfPath(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-primary/20 bg-white text-primary"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-primary mb-1" htmlFor="nl-test-email">
                Optional Test Email (leave blank when broadcasting to all)
              </label>
              <input
                id="nl-test-email"
                type="email"
                value={testEmail}
                onChange={(e) => setTestEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full px-4 py-3 rounded-xl border border-primary/20 bg-white text-primary"
              />
            </div>

            {resultMsg && (
              <div
                className={`p-3 rounded-xl text-sm font-medium ${status === 'error'
                    ? 'bg-red-50 text-red-700 border border-red-200'
                    : 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                  }`}
              >
                {resultMsg}
              </div>
            )}

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                disabled={status === 'sending' || !testEmail.trim() || !adminSecret}
                onClick={(e) => handleDispatch(e, true)}
                className="px-6 py-3 rounded-full btn-3d-glass text-primary font-semibold text-sm disabled:opacity-50 cursor-pointer"
              >
                Send Test Email
              </button>
              <button
                type="submit"
                disabled={status === 'sending' || !adminSecret}
                className="px-7 py-3 rounded-full bg-secondary-container hover:bg-secondary text-on-primary font-semibold text-sm disabled:opacity-50 cursor-pointer"
              >
                {status === 'sending' ? 'Sending...' : 'Send to All Subscribers'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
