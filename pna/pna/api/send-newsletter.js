import { checkRateLimit, escapeHtml, verifyAdminRequest } from './_auth.js';

export default async function handler(req, res) {
  if (!checkRateLimit(req, res, { keyPrefix: 'admin-newsletter', max: 10, windowMs: 60_000 })) {
    return;
  }

  if (!verifyAdminRequest(req, res)) {
    return;
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const contentType = req.headers['content-type'] || '';
  if (!contentType.includes('application/json')) {
    return res.status(415).json({ error: 'Unsupported media type' });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const audienceId = process.env.RESEND_AUDIENCE_ID;
  const fromEmail =
    process.env.NEWSLETTER_FROM_EMAIL || 'Prashidhda & Associates <newsletter@capna.com.np>';
  const siteUrl = process.env.SITE_URL || 'https://www.capna.com.np';

  if (!apiKey || !audienceId) {
    return res.status(503).json({
      error: 'Missing RESEND_API_KEY or RESEND_AUDIENCE_ID environment variables.',
    });
  }

  const {
    subject = 'Highlights on Budget & Finance Bill Amendments — FY 2083/84',
    summary = 'Please find our comparative 25-page guide covering Finance Bill, 2083 updates on Income Tax slabs, IT Sweat Equity, Transfer Pricing & Safe Harbour rules, Capital Gains, VAT Act amendments, and non-compliance waivers.',
    pdfPath = '/newsletters/budget-finance-bill-highlights-fy-2083-84.pdf',
    testEmail = '',
  } = req.body || {};

  const rawPdfUrl = pdfPath.startsWith('https://')
    ? pdfPath
    : pdfPath.startsWith('/')
      ? `${siteUrl}${pdfPath}`
      : `${siteUrl}/newsletters/budget-finance-bill-highlights-fy-2083-84.pdf`;

  const safeSubject = escapeHtml(subject);
  const safeSummary = escapeHtml(summary);
  const safePdfUrl = escapeHtml(rawPdfUrl);
  const safeSiteUrl = escapeHtml(siteUrl);

  try {
    let recipients = [];

    if (testEmail && typeof testEmail === 'string' && testEmail.trim()) {
      recipients = [testEmail.trim()];
    } else {
      // Fetch active subscribers from Resend Audience
      const listRes = await fetch(`https://api.resend.com/audiences/${audienceId}/contacts`, {
        headers: { Authorization: `Bearer ${apiKey}` },
      });

      if (!listRes.ok) {
        const errData = await listRes.json().catch(() => ({}));
        throw new Error(errData.message || 'Failed to fetch subscribers.');
      }

      const listData = await listRes.json();
      recipients = (listData.data || [])
        .filter((c) => !c.unsubscribed && c.email)
        .map((c) => c.email);
    }

    if (recipients.length === 0) {
      return res.status(200).json({ ok: true, sentCount: 0, message: 'No active subscribers found.' });
    }

    const htmlBody = `
      <div style="font-family: Arial, sans-serif; max-width: 620px; margin: 0 auto; color: #00254c; padding: 24px;">
        <div style="border-bottom: 2px solid #fd933f; padding-bottom: 12px; margin-bottom: 20px;">
          <h2 style="margin: 0; color: #00254c;">Prashidhda &amp; Associates</h2>
          <p style="margin: 4px 0 0 0; color: #64748b; font-size: 13px;">Chartered Accountants · Newsletter</p>
        </div>
        <h3 style="color: #00254c; margin-top: 0;">${safeSubject}</h3>
        <p style="color: #334155; line-height: 1.65; white-space: pre-line;">${safeSummary}</p>
        <div style="margin: 28px 0;">
          <a href="${safePdfUrl}"
             style="display: inline-block; padding: 12px 24px; background: #fd933f; color: #ffffff; text-decoration: none; border-radius: 999px; font-weight: 600;">
            Download Full Newsletter PDF
          </a>
        </div>
        <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 24px 0;" />
        <p style="font-size: 12px; color: #64748b;">
          Prashidhda &amp; Associates · Kathmandu, Nepal ·
          <a href="${safeSiteUrl}" style="color: #00254c;">${safeSiteUrl}</a>
        </p>
      </div>
    `;

    // Send in batches of up to 100 via Resend batch endpoint
    let sentCount = 0;
    const chunkSize = 100;
    for (let i = 0; i < recipients.length; i += chunkSize) {
      const batch = recipients.slice(i, i + chunkSize).map((to) => ({
        from: fromEmail,
        to: [to],
        subject,
        html: htmlBody,
      }));

      const sendRes = await fetch('https://api.resend.com/emails/batch', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(batch),
      });

      if (!sendRes.ok) {
        const errData = await sendRes.json().catch(() => ({}));
        throw new Error(errData.message || 'Failed to send newsletter batch.');
      }

      sentCount += batch.length;
    }

    return res.status(200).json({
      ok: true,
      sentCount,
      message: `Newsletter sent to ${sentCount} recipient${sentCount === 1 ? '' : 's'}.`,
    });
  } catch (err) {
    return res.status(500).json({ error: err.message || 'Failed to dispatch newsletter.' });
  }
}
