export interface NavItem {
  label: string;
  href: string;
}

export interface TickerItem {
  id: string;
  text: string;
  emphasis?: boolean;
}

export const SITE_METADATA = {
  title: 'Shilpakar — Contemporary Nepali Craft',
  description:
    'Shilpakar is a Nepal-based curated showroom for contemporary Nepali sculpture, architectural woodcarving, copperwork, and bespoke commissions.',
  siteName: 'Shilpakar',
  locale: 'en_US',
};

export const NAV_ITEMS: NavItem[] = [
  { label: 'Catalogue', href: '/catalogue' },
  { label: 'Commissions', href: '/commissions' },
  { label: 'Our Process', href: '/commissions#process' },
  { label: 'About', href: '/about' },
];

export const HERO_COPY = {
  headlineLine1: 'Contemporary Nepali Craft,',
  headlineLine2Prefix: 'Made with ',
  headlineLine2Accent: 'Care',
  playLabel: 'Watch the carving',
  playModalTitle: 'Workshop Process Film',
  playModalBody:
    'Short workshop documentation is being prepared. Please check back or request studio notes via the commissions page.',
  // TODO: Verify "Made to order · Inspected in Nepal before export" logistics and inspection process with Shilpakar before launch.
  infoLine: 'Made to order · Inspected in Nepal before export',
  primaryCtaLabel: 'BROWSE THE CATALOGUE',
  primaryCtaHref: '/catalogue',
  secondaryCtaLabel: 'Request a Commission',
  secondaryCtaHref: '/commissions',
  viewerCaption: '3D view is a representation. The handmade piece may vary slightly.',
  chipLabel3D: 'Drag to rotate in 3D',
  chipLabelTilt: 'Move to tilt',
  chipLabelBackToPhoto: 'Return to still photo',
};

export const CATALOGUE_COPY = {
  eyebrow: 'Curated Showroom · Sample Preview',
  titlePrefix: 'The ',
  titleAccent: 'Catalogue',
  description:
    'Contemporary stoneware, woodcarving, and copperwork shaped by hand in independent Nepali workshops. Each piece is available by direct enquiry or custom variation.',
  sampleBanner:
    'Sample content for design preview — materials, prices, and lead times shown below are representative estimates.',
  searchPlaceholder: 'Search pieces or materials...',
  filtersTitle: 'Filters',
  mobileFiltersButton: 'Filters',
  applyFiltersLabel: 'Apply filters',
  clearFiltersLabel: 'Clear filters',
  resetAllLabel: 'Reset all',
  emptyTitle: 'No pieces match these filters',
  emptyBody:
    'Try clearing a material or discipline filter, or contact us to commission a custom piece.',
  loadMoreLabel: 'Load more',
  allShownLabel: 'All curated pieces shown',
  cardEnquireLabel: 'Enquire',
  startingFromLabel: 'Starting from',
  sortOptions: [
    { value: 'featured', label: 'Sort: Featured' },
    { value: 'price-asc', label: 'Price: Low to High' },
    { value: 'price-desc', label: 'Price: High to Low' },
    { value: 'lead-asc', label: 'Shortest Lead Time' },
  ] as const,
};

export const DETAIL_COPY = {
  backToCatalogue: 'Back to Catalogue',
  photosTab: 'Photos',
  threeDTab: '3D view',
  stageBadge3D: 'Interactive 3D Stage',
  stageBadgeTilt: 'Interactive Tilt Stage',
  stageBadgePhotos: 'Studio Photography',
  actualSizeLabel: 'Actual size',
  rotateControlLabel: 'Rotate',
  zoomControlLabel: 'Zoom',
  resetControlLabel: 'Reset',
  fullscreenControlLabel: 'Fullscreen',
  viewerCaption: '3D view is a representation. The handmade piece may vary slightly.',
  chipLabel3D: 'Drag to rotate in 3D',
  chipLabelTilt: 'Move to tilt',
  startingFromPrefix: 'Starting from',
  madeToOrderNote: 'Made to order: natural materials vary slightly.',
  shippingDutiesNote: 'Shipping, import taxes and duties are quoted separately.',
  specLabels: {
    material: 'Material',
    dimensions: 'Dimensions',
    weight: 'Weight',
    leadTime: 'Lead time',
    care: 'Care',
  },
  provenanceTitle: 'Provenance',
  provenanceVerifiedBadge: 'Verified',
  provenanceToConfirmBadge: 'To be confirmed',
  provenanceVerifiedText:
    'Workshop record and craft material specification verified directly with the creating studio prior to publication.',
  provenanceToConfirmText:
    'Sample content for design preview. Final workshop documentation, exact material notes, and export clearance checks are confirmed prior to publication.',
  primaryCtaLabel: 'Enquire about this piece',
  secondaryCtaLabel: 'Request a custom variation',
  relatedTitle: 'You may also like',
  notFoundTitle: 'Piece not found',
  notFoundBody:
    'The piece you requested is not in the current showroom preview. Browse the full catalogue or enquire about a custom commission.',
  enquiryPlaceholderTitle: 'Piece Enquiry (Preview)',
  enquiryPlaceholderBody:
    'The interactive enquiry slide-over form is scheduled for the next milestone. You can continue to the full enquiry page below.',
  enquiryPlaceholderContinue: 'Open standalone enquiry page',
};

export const FOOTER_LEGAL_LINKS: NavItem[] = [
  { label: 'Privacy', href: '/privacy' },
  { label: 'Terms', href: '/terms' },
  { label: 'FAQ', href: '/faq' },
  { label: 'Shipping & Returns', href: '/shipping-returns' },
  { label: 'Contact', href: '/contact' },
];

export const FORMS_COPY = {
  errorSummaryTitle: 'Please check the following before sending:',
  submittingLabel: 'Sending...',
  retryErrorTitle: 'Could not send your request right now',
  retryErrorFallback:
    'Please check your connection or try again. Your answers have been preserved.',
  retryButtonLabel: 'Try again',
  startingEstimateNote:
    'Price is a starting estimate. Final price is confirmed in a written quote.',
  noChargeNote:
    'Shipping, import taxes and duties are quoted separately. Nothing is charged by sending this form.',
  responseTimeNote:
    'We will reply by email with next steps. [Response time to be confirmed]',
  spamPlaceholderLabel:
    'Verification placeholder (Cloudflare Turnstile will replace this check before launch)',
  enquiry: {
    eyebrow: 'Direct Showroom Enquiry',
    title: 'Enquire about a piece',
    intro:
      'Send us your details and delivery country. A written quote with crating and workshop lead time follows by email—no payment is taken here.',
    changePieceLabel: 'Change piece',
    generalPieceTitle: 'General Catalogue Enquiry',
    generalPieceBody:
      'Ask about availability, dimensions, finish options, or international crating for any piece in the collection.',
    submitLabel: 'SEND ENQUIRY',
    commissionLinkLabel: 'Request a custom commission instead',
    successTitle: 'Thank you. Your enquiry has been received.',
    successBody:
      'We have logged your piece enquiry for preview review. No payment has been taken. [Response time to be confirmed]',
    sendAnotherLabel: 'Send another enquiry',
    stepsHeading: 'What happens next',
    steps: [
      {
        num: '01',
        title: 'We review your enquiry',
        description:
          'Our showroom team checks your destination country, quantity, and any finish questions.',
      },
      {
        num: '02',
        title: 'We confirm details and feasibility',
        description:
          'We verify workshop schedule, crating dimensions, and international freight options.',
      },
      {
        num: '03',
        title: 'You receive a written quote',
        description:
          'We send a clear written quote by email showing piece price, crating, and lead time.',
      },
      {
        num: '04',
        title: 'You approve before anything is produced',
        description:
          'Workshop fabrication begins only once you review and confirm the written quote.',
      },
    ],
  },
  commission: {
    eyebrow: 'Bespoke Workshop Commissions',
    titlePrefix: 'Commission ',
    titleAccent: 'a piece',
    intro:
      'Work directly with our partner workshops in Nepal to adapt an existing form or realise a custom architectural piece to your dimensions.',
    formTitle: 'Commission Brief',
    formBadge: 'Written quote · [Response time to be confirmed]',
    submitLabel: 'Submit commission request',
    noDepositNote: 'No payment or deposit required now',
    uploadHelp:
      'Drop JPG, PNG, or WebP images here, or browse (up to 5 files, max 5 MB each)',
    successTitle: 'Thank you. We will reply with a written quote.',
    successBody:
      'Your commission brief has been received for preview review. [Response time to be confirmed]',
    sendAnotherLabel: 'Submit another request',
    previewTitle: 'Preview your idea',
    previewTag: 'Material Study',
    previewCaption:
      'Illustrative only; specifications are confirmed in writing. Sample content for design preview.',
    stepsHeading: 'What happens next',
    steps: [
      {
        num: '01',
        title: 'Brief & workshop pairing',
        description:
          'We review your dimensions, material preference, and reference drawings with a specialist partner workshop.',
      },
      {
        num: '02',
        title: 'Written quote & schedule',
        description:
          'You receive a written quote, fabrication timeline, and crating estimate. [Response time to be confirmed]',
      },
      {
        num: '03',
        title: 'In-progress studio updates',
        description:
          'We share studio photographs at carving, casting, and patination milestones for your review.',
      },
      {
        num: '04',
        title: 'Inspection & crated dispatch',
        description:
          'Every piece is inspected in Nepal, packed in custom timber crates, and dispatched worldwide.',
      },
    ],
  },
};

export const FOOTER_COPY = {
  sampleNote: 'Sample content for design preview',
  showroomLine:
    'Contemporary Nepali Craft Showroom · International Trade & Collector Enquiries',
  allUpdatesLabel: 'ALL UPDATES',
  updatesModalTitle: 'Workshop Updates (Sample)',
  updatesModalDescription:
    'Sample studio status notes shown for design preview. Live commission timelines are confirmed individually upon enquiry.',
  socialLinks: [
    {
      id: 'instagram',
      label: 'Shilpakar Instagram',
      href: '#instagram',
    },
    {
      id: 'facebook',
      label: 'Shilpakar Facebook',
      href: '#facebook',
    },
  ],
  tickerItems: [
    {
      id: 'update-1',
      text: 'Sample update: stone lion, carving in progress',
      emphasis: true,
    },
    {
      id: 'update-2',
      text: 'Sample update: walnut panel, awaiting inspection',
      emphasis: false,
    },
    {
      id: 'update-3',
      text: 'Sample update: hammered copper vessel, patination underway',
      emphasis: true,
    },
  ] satisfies TickerItem[],
};
