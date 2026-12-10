import { NextResponse } from 'next/server';
import { checkRateLimit, getClientIp } from '@/lib/rateLimit';
import { enquirySchema } from '@/lib/schemas/forms';

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const rate = checkRateLimit(`enquiry:${ip}`);
  if (!rate.allowed) {
    return NextResponse.json(
      {
        ok: false,
        error: 'Too many enquiry attempts. Please wait a few minutes and try again.',
      },
      { status: 429 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Invalid request payload.' },
      { status: 400 },
    );
  }

  // Honeypot guard
  if (
    body &&
    typeof body === 'object' &&
    'website' in body &&
    typeof (body as { website?: unknown }).website === 'string' &&
    (body as { website: string }).website.trim().length > 0
  ) {
    return NextResponse.json(
      { ok: false, error: 'Submission rejected.' },
      { status: 400 },
    );
  }

  const normalizedBody =
    body && typeof body === 'object'
      ? {
          pieceSlug: '',
          pieceName: '',
          phoneCountryCode: '+1',
          phone: '',
          tradeOrganisation: '',
          tradeProjectScope: '',
          interests: [],
          message: '',
          newsOptIn: false,
          website: '',
          ...(body as Record<string, unknown>),
        }
      : body;

  const parsed = enquirySchema.safeParse(normalizedBody);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        error: 'Please review the highlighted fields below.',
        fieldErrors: parsed.error.flatten().fieldErrors,
      },
      { status: 400 },
    );
  }

  // TODO: Verify Cloudflare Turnstile token server-side before accepting submission.
  // TODO: Send showroom notification and buyer acknowledgement emails via Resend.
  // TODO: Persist enquiry record in database with retention policy.

  // Log only non-personal metadata in preview mode (no PII stored or transmitted)
  console.info('[api/enquiry] Preview enquiry validated', {
    pieceSlug: parsed.data.pieceSlug || 'general',
    enquiringAs: parsed.data.enquiringAs,
    deliveryCountry: parsed.data.deliveryCountry,
    quantity: parsed.data.quantity,
    interestsCount: parsed.data.interests.length,
    preferredReply: parsed.data.preferredReply,
  });

  return NextResponse.json({
    ok: true,
    referenceId: `ENQ-PREVIEW-${Date.now().toString(36).toUpperCase()}`,
  });
}
