import { z } from 'zod';

export const ENQUIRING_AS_OPTIONS = [
  { value: 'individual', label: 'Individual buyer' },
  { value: 'designer-architect', label: 'Interior designer or architect' },
  { value: 'retailer-gallery', label: 'Retailer or gallery' },
  { value: 'hotel-hospitality', label: 'Hotel or hospitality' },
] as const;

export type EnquiringAsValue = (typeof ENQUIRING_AS_OPTIONS)[number]['value'];

export const TRADE_BUYER_TYPES: ReadonlySet<EnquiringAsValue> = new Set<EnquiringAsValue>(
  ['designer-architect', 'retailer-gallery', 'hotel-hospitality'],
);

export const COUNTRY_OPTIONS = [
  'United States',
  'United Kingdom',
  'European Union',
  'Australia',
  'Japan',
  'Canada',
  'Singapore',
  'Switzerland',
  'Other',
] as const;

export const PHONE_CODE_OPTIONS = [
  '+1',
  '+44',
  '+61',
  '+81',
  '+65',
  '+41',
  '+49',
  '+33',
  '+977',
] as const;

export const TIMING_OPTIONS = [
  'No fixed date',
  'Within 3 months',
  '3 to 6 months',
  'For a specific date',
] as const;

export const INTEREST_OPTIONS = [
  'More photos or video',
  'Exact dimensions and weight',
  'Material and finish options',
  'A custom variation',
  'Wholesale or trade pricing',
  'Shipping and delivery information',
] as const;

export const REPLY_METHOD_OPTIONS = [
  { value: 'email', label: 'Email' },
  { value: 'whatsapp', label: 'WhatsApp' },
] as const;

export const LANGUAGE_OPTIONS = ['English', 'Japanese', 'French'] as const;

export const COMMISSION_CATEGORY_OPTIONS = [
  'Copperwork & Bronze',
  'Woodcarving',
  'Stonework',
  'Mixed Architectural',
] as const;

export const COMMISSION_MATERIAL_OPTIONS = [
  'Lost-wax cast gilt bronze',
  'Hand-raised heavy copper',
  'Seasoned sal or walnut wood',
  'Hand-carved grey stone',
] as const;

export const COMMISSION_TIMELINE_OPTIONS = [
  '8–12 weeks',
  '3–6 months',
  'Flexible',
] as const;

export const COMMISSION_BUDGET_OPTIONS = [
  '$2,000 – $4,000',
  '$4,000 – $8,000',
  '$8,000 – $15,000',
  '$15,000+',
] as const;

export const MAX_COMMISSION_FILES = 5;
export const MAX_COMMISSION_FILE_BYTES = 5 * 1024 * 1024; // 5 MB
export const ALLOWED_IMAGE_MIME_TYPES = [
  'image/jpeg',
  'image/png',
  'image/webp',
] as const;

const ALLOWED_IMAGE_EXTENSIONS = ['.jpg', '.jpeg', '.png', '.webp'];

export interface FileValidationTarget {
  name: string;
  type: string;
  size: number;
}

export function validateReferenceFiles(files: FileValidationTarget[]): string | null {
  if (files.length > MAX_COMMISSION_FILES) {
    return `Please attach at most ${MAX_COMMISSION_FILES} reference images.`;
  }

  for (const file of files) {
    const lowerName = file.name.toLowerCase();
    const hasAllowedExt = ALLOWED_IMAGE_EXTENSIONS.some((ext) => lowerName.endsWith(ext));
    const hasAllowedMime = (ALLOWED_IMAGE_MIME_TYPES as readonly string[]).includes(
      file.type,
    );

    if (!hasAllowedMime && !hasAllowedExt) {
      return `"${file.name}" is not a supported image format. Use JPG, PNG, or WebP.`;
    }

    if (file.size <= 0 || file.size > MAX_COMMISSION_FILE_BYTES) {
      return `"${file.name}" exceeds the 5 MB per-file limit.`;
    }
  }

  return null;
}

// Shared primitive field schemas reused across enquiry & commission forms
export const sharedFieldSchemas = {
  fullName: z
    .string()
    .trim()
    .min(2, 'Please enter your full name (at least 2 characters).')
    .max(120, 'Full name must be 120 characters or fewer.'),
  email: z
    .string()
    .trim()
    .email('Please enter a valid email address.')
    .max(160, 'Email must be 160 characters or fewer.'),
  country: z.string().trim().min(1, 'Please select a country or region.'),
  quantity: z
    .number({ message: 'Please enter a valid quantity.' })
    .int('Quantity must be a whole number.')
    .min(1, 'Quantity must be at least 1.')
    .max(99, 'For quantities over 99, please note your requirement in the message.'),
  privacyConsent: z
    .boolean()
    .refine(
      (val) => val === true,
      'Please confirm the Privacy Notice so we may reply to your enquiry.',
    ),
  spamPlaceholder: z
    .boolean()
    .refine(
      (val) => val === true,
      'Please complete the verification check before sending.',
    ),
  honeypot: z.string().max(0, 'Invalid submission.'),
};

export const enquirySchema = z
  .object({
    pieceSlug: z.string().trim(),
    pieceName: z.string().trim(),
    fullName: sharedFieldSchemas.fullName,
    email: sharedFieldSchemas.email,
    phoneCountryCode: z.string().trim(),
    phone: z.string().trim().max(32, 'Phone number must be 32 characters or fewer.'),
    country: sharedFieldSchemas.country,
    enquiringAs: z.enum([
      'individual',
      'designer-architect',
      'retailer-gallery',
      'hotel-hospitality',
    ]),
    tradeOrganisation: z
      .string()
      .trim()
      .max(140, 'Organisation name must be 140 characters or fewer.'),
    tradeProjectScope: z
      .string()
      .trim()
      .max(140, 'Project or store context must be 140 characters or fewer.'),
    quantity: sharedFieldSchemas.quantity,
    deliveryCountry: sharedFieldSchemas.country,
    timing: z.string().trim().min(1, 'Please select when the piece is needed.'),
    interests: z.array(z.string()),
    message: z.string().trim().max(500, 'Message must be 500 characters or fewer.'),
    preferredReply: z.enum(['email', 'whatsapp']),
    preferredLanguage: z.string().trim().min(1),
    privacyConsent: sharedFieldSchemas.privacyConsent,
    newsOptIn: z.boolean(),
    spamPlaceholder: sharedFieldSchemas.spamPlaceholder,
    website: sharedFieldSchemas.honeypot,
  })
  .superRefine((data, ctx) => {
    if (
      TRADE_BUYER_TYPES.has(data.enquiringAs) &&
      data.tradeOrganisation.trim().length < 2
    ) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['tradeOrganisation'],
        message: 'Please enter your practice, gallery, or hospitality business name.',
      });
    }

    if (data.preferredReply === 'whatsapp' && data.phone.trim().length < 5) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['phone'],
        message: 'Please provide a WhatsApp number if you prefer a WhatsApp reply.',
      });
    }
  });

export type EnquiryFormValues = z.infer<typeof enquirySchema>;

export const commissionSchema = z.object({
  pieceSlug: z.string().trim(),
  fullName: sharedFieldSchemas.fullName,
  email: sharedFieldSchemas.email,
  organisation: z
    .string()
    .trim()
    .max(140, 'Organisation name must be 140 characters or fewer.'),
  category: z.string().trim().min(1, 'Please choose a craft category.'),
  preferredMaterial: z.string().trim().min(1, 'Please choose a preferred material.'),
  approximateDimensions: z
    .string()
    .trim()
    .max(120, 'Dimensions note must be 120 characters or fewer.'),
  quantity: sharedFieldSchemas.quantity,
  timeline: z.string().trim().min(1, 'Please choose a target timeline.'),
  budgetRange: z.string().trim().min(1, 'Please choose a budget range.'),
  deliveryCountry: sharedFieldSchemas.country,
  notes: z.string().trim().max(1000, 'Project notes must be 1,000 characters or fewer.'),
  privacyConsent: sharedFieldSchemas.privacyConsent,
  spamPlaceholder: sharedFieldSchemas.spamPlaceholder,
  website: sharedFieldSchemas.honeypot,
});

export type CommissionFormValues = z.infer<typeof commissionSchema>;
