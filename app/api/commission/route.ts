import { NextResponse } from 'next/server';
import { checkRateLimit, getClientIp } from '@/lib/rateLimit';
import { commissionSchema, validateReferenceFiles } from '@/lib/schemas/forms';

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const rate = checkRateLimit(`commission:${ip}`);
  if (!rate.allowed) {
    return NextResponse.json(
      {
        ok: false,
        error: 'Too many commission attempts. Please wait a few minutes and try again.',
      },
      { status: 429 },
    );
  }

  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Invalid form submission.' },
      { status: 400 },
    );
  }

  const getStr = (key: string) => {
    const val = formData.get(key);
    return typeof val === 'string' ? val : '';
  };

  // Honeypot guard
  if (getStr('website').trim().length > 0) {
    return NextResponse.json(
      { ok: false, error: 'Submission rejected.' },
      { status: 400 },
    );
  }

  const rawPayload = {
    pieceSlug: getStr('pieceSlug'),
    fullName: getStr('fullName'),
    email: getStr('email'),
    organisation: getStr('organisation'),
    category: getStr('category'),
    preferredMaterial: getStr('preferredMaterial'),
    approximateDimensions: getStr('approximateDimensions'),
    quantity: Number(getStr('quantity')),
    timeline: getStr('timeline'),
    budgetRange: getStr('budgetRange'),
    deliveryCountry: getStr('deliveryCountry'),
    notes: getStr('notes'),
    privacyConsent: getStr('privacyConsent') === 'true',
    spamPlaceholder: getStr('spamPlaceholder') === 'true',
    website: getStr('website'),
  };

  const parsed = commissionSchema.safeParse(rawPayload);
  const files = formData
    .getAll('referenceImages')
    .filter((entry): entry is File => entry instanceof File && entry.name.length > 0);

  const fileError = validateReferenceFiles(
    files.map((f) => ({ name: f.name, type: f.type, size: f.size })),
  );

  if (!parsed.success || fileError) {
    const fieldErrors: Record<string, string[]> = parsed.success
      ? {}
      : { ...parsed.error.flatten().fieldErrors };

    if (fileError) {
      fieldErrors.referenceImages = [fileError];
    }

    return NextResponse.json(
      {
        ok: false,
        error: 'Please review the highlighted fields below.',
        fieldErrors,
      },
      { status: 400 },
    );
  }

  // TODO: Verify Cloudflare Turnstile token server-side before accepting submission.
  // TODO: Upload validated reference images to private object storage with virus scanning.
  // TODO: Send commission brief confirmation and workshop alert via Resend.
  // TODO: Persist commission record in database.

  // Log only non-personal metadata in preview mode (no PII or binary files stored)
  console.info('[api/commission] Preview commission validated', {
    category: parsed.data.category,
    preferredMaterial: parsed.data.preferredMaterial,
    deliveryCountry: parsed.data.deliveryCountry,
    quantity: parsed.data.quantity,
    budgetRange: parsed.data.budgetRange,
    referenceFileCount: files.length,
  });

  return NextResponse.json({
    ok: true,
    referenceId: `COM-PREVIEW-${Date.now().toString(36).toUpperCase()}`,
  });
}
