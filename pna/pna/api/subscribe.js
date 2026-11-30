import {
  applyApiSecurityHeaders,
  checkRateLimit,
  isAllowedBrowserOrigin,
  verifyAdminRequest,
} from './_auth.js';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export default async function handler(req, res) {
  applyApiSecurityHeaders(res);

  if (process.env.API_LOCKDOWN === 'true') {
    if (!verifyAdminRequest(req, res)) return;
  } else if (!isAllowedBrowserOrigin(req)) {
    return res.status(403).json({ error: 'Forbidden' });
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const contentType = req.headers['content-type'] || '';
  if (!contentType.includes('application/json')) {
    return res.status(415).json({ error: 'Unsupported media type' });
  }

  if (!checkRateLimit(req, res, { keyPrefix: 'subscribe', max: 5, windowMs: 60_000 })) {
    return;
  }

  const { email } = req.body || {};
  const cleanEmail = typeof email === 'string' ? email.trim().toLowerCase() : '';

  if (
    !cleanEmail ||
    cleanEmail.length > 254 ||
    /[\r\n]/.test(cleanEmail) ||
    !EMAIL_REGEX.test(cleanEmail)
  ) {
    return res.status(400).json({ error: 'Please provide a valid email address.' });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const audienceId = process.env.RESEND_AUDIENCE_ID;
  const fromEmail =
    process.env.NEWSLETTER_FROM_EMAIL || 'Prashidhda & Associates <newsletter@capna.com.np>';
  const siteUrl = process.env.SITE_URL || 'https://www.capna.com.np';

  if (!apiKey || !audienceId) {
    // Resend not configured yet — notify infocapna@gmail.com via FormSubmit so no subscriber is lost
    const siteUrl = process.env.SITE_URL || 'https://www.capna.com.np';
    try {
      await fetch('https://formsubmit.co/ajax/infocapna@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          email: cleanEmail,
          name: 'Newsletter Subscriber',
          message: `Please add ${cleanEmail} to the newsletter mailing list.\n\nSite: ${siteUrl}`,
          _subject: `New Newsletter Subscriber: ${cleanEmail}`,
          _template: 'table',
        }),
      });
    } catch {
      // Best-effort — don't fail the user if the notification email also fails
    }
    return res.status(200).json({
      ok: true,
      fallback: true,
      message:
        'You are subscribed! We have noted your email and will reach out when our newsletter service is fully live.',
    });
  }

  try {
    // 0. Check if already subscribed in Resend Audience
    const existingRes = await fetch(
      `https://api.resend.com/audiences/${audienceId}/contacts/${encodeURIComponent(cleanEmail)}`,
      {
        method: 'GET',
        headers: {
          Authorization: `Bearer ${apiKey}`,
        },
      }
    );

    if (existingRes.ok) {
      const existingContact = await existingRes.json().catch(() => null);
      if (existingContact && existingContact.unsubscribed === false) {
        return res.status(200).json({
          ok: true,
          alreadySubscribed: true,
          message: 'This email is already subscribed to our newsletter.',
        });
      }
    }

    // 1. Add contact to Resend Audience
    const contactRes = await fetch(`https://api.resend.com/audiences/${audienceId}/contacts`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email: cleanEmail,
        unsubscribed: false,
      }),
    });

    if (!contactRes.ok) {
      const errData = await contactRes.json().catch(() => ({}));
      throw new Error(errData.message || 'Failed to register subscriber.');
    }

    // 2. Send welcome email with link to latest newsletter
    const emailRes = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [cleanEmail],
        subject: 'Welcome to Prashidhda & Associates Newsletter',
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; color: #00254c;">
            <h2 style="color: #00254c;">Thank you for subscribing</h2>
            <p style="color: #334155; line-height: 1.6;">
              You are now subscribed to newsletters, tax circulars, and Finance Bill updates from
              <strong>Prashidhda &amp; Associates, Chartered Accountants</strong>.
            </p>
            <div style="margin: 24px 0; padding: 16px; background: #f8fafc; border-left: 4px solid #fd933f; border-radius: 6px;">
              <p style="margin: 0 0 8px 0; font-weight: bold;">Latest Release: Highlights on Budget &amp; Finance Bill Amendments — FY 2083/84</p>
              <a href="${siteUrl}/newsletters/budget-finance-bill-highlights-fy-2083-84.pdf"
                 style="display: inline-block; padding: 10px 18px; background: #fd933f; color: #ffffff; text-decoration: none; border-radius: 999px; font-weight: 600;">
                Download PDF (25 Pages)
              </a>
            </div>
            <p style="font-size: 12px; color: #64748b;">
              Prashidhda &amp; Associates · Kathmandu, Nepal · <a href="${siteUrl}" style="color: #00254c;">${siteUrl}</a>
            </p>
          </div>
        `,
      }),
    });

    if (!emailRes.ok) {
      const emailErr = await emailRes.json().catch(() => ({}));
      throw new Error(emailErr.message || 'Subscribed, but failed to send welcome email.');
    }

    return res.status(200).json({
      ok: true,
      message: 'Subscribed! A welcome email with our latest newsletter has been sent.',
    });
  } catch {
    return res.status(500).json({ error: 'Unable to complete subscription right now. Please try again later.' });
  }
}
