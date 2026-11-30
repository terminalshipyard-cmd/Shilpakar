/**
 * CLI script to broadcast a newsletter email directly to all subscribers in Resend Audience.
 *
 * Usage:
 *   RESEND_API_KEY=... RESEND_AUDIENCE_ID=... node scripts/send-newsletter.mjs
 */

const apiKey = process.env.RESEND_API_KEY;
const audienceId = process.env.RESEND_AUDIENCE_ID;
const fromEmail =
  process.env.NEWSLETTER_FROM_EMAIL || 'Prashidhda & Associates <newsletter@capna.com.np>';
const siteUrl = process.env.SITE_URL || 'https://www.capna.com.np';

const subject =
  process.env.NEWSLETTER_SUBJECT ||
  'Highlights on Budget & Finance Bill Amendments — FY 2083/84';
const pdfUrl =
  process.env.NEWSLETTER_PDF_URL ||
  `${siteUrl}/newsletters/budget-finance-bill-highlights-fy-2083-84.pdf`;
const summary =
  process.env.NEWSLETTER_SUMMARY ||
  'A comparative 25-page guide summarizing key changes in the Finance Bill, 2083 — covering revised individual income tax slabs, IT sector sweat equity exemptions, transfer pricing & Safe Harbour rules, securities and land/building capital gains rates, VAT Act amendments, and penalty waivers for non-compliers.';

if (!apiKey || !audienceId) {
  console.error('Error: RESEND_API_KEY and RESEND_AUDIENCE_ID must be set.');
  process.exit(1);
}

const listRes = await fetch(`https://api.resend.com/audiences/${audienceId}/contacts`, {
  headers: { Authorization: `Bearer ${apiKey}` },
});

if (!listRes.ok) {
  console.error('Failed to fetch subscribers:', await listRes.text());
  process.exit(1);
}

const { data = [] } = await listRes.json();
const recipients = data.filter((c) => !c.unsubscribed && c.email).map((c) => c.email);

if (recipients.length === 0) {
  console.log('No active subscribers found.');
  process.exit(0);
}

const htmlBody = `
  <div style="font-family: Arial, sans-serif; max-width: 620px; margin: 0 auto; color: #00254c; padding: 24px;">
    <h2 style="color: #00254c; border-bottom: 2px solid #fd933f; padding-bottom: 10px;">
      Prashidhda &amp; Associates — Newsletter
    </h2>
    <h3>${subject}</h3>
    <p style="color: #334155; line-height: 1.65;">${summary}</p>
    <p style="margin: 24px 0;">
      <a href="${pdfUrl}" style="display: inline-block; padding: 12px 24px; background: #fd933f; color: #ffffff; text-decoration: none; border-radius: 999px; font-weight: 600;">
        Download Full Newsletter PDF
      </a>
    </p>
    <p style="font-size: 12px; color: #64748b;">
      Prashidhda &amp; Associates · Kathmandu, Nepal · ${siteUrl}
    </p>
  </div>
`;

const batch = recipients.map((to) => ({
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
  console.error('Failed to send newsletter:', await sendRes.text());
  process.exit(1);
}

console.log(`Newsletter sent to ${recipients.length} subscriber(s).`);
