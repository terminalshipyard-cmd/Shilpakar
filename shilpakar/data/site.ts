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
  { label: 'About', href: '/catalogue#about' },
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

export const FOOTER_COPY = {
  sampleNote: 'Sample content for design preview',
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
