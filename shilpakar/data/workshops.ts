export interface SampleWorkshop {
  id: string;
  /** Sample placeholder studio name — replace with verified workshop consent record before launch */
  name: string;
  disciplineLine: string;
  summary: string;
  imageSrc: string;
  imageAlt: string;
  imageWidth: number;
  imageHeight: number;
  permissionLabel: string;
  isSamplePreview: boolean;
}

export interface BrandValue {
  title: string;
  description: string;
}

export const ABOUT_COPY = {
  eyebrow: 'Curated Craft Showroom · Sample Preview',
  titlePrefix: 'About ',
  titleAccent: 'Shilpakar',
  intro:
    'Shilpakar connects international collectors, interior architects, and galleries directly with independent metalworking, woodcarving, and stone workshops in Nepal.',
  portraitSrc: '/images/placeholder-hands-copper.svg',
  portraitAlt:
    'Placeholder studio illustration representing hand-chased copper craftwork',
  pullQuote:
    '“Every piece begins in an independent workshop—shaped at human pace, inspected in Nepal, and documented before crating.”',
  storyParagraphs: [
    'We operate as a curated showroom and commission channel rather than an automated store. Every work is made to order or paired directly with partner studios.',
    'Buyers receive transparent material specifications, realistic workshop lead times, and written international crating estimates.',
  ],
  workshopsEyebrow: 'Partner Studios (Sample)',
  workshopsTitle: 'Our workshops',
  workshopsNote:
    'Sample content for design preview — workshop stories are published only with explicit maker consent.',
  ctaEyebrow: 'Custom Commissions',
  ctaHeadline: 'Have a specific space or proportion in mind?',
  ctaBody:
    'Share your dimensions and material preferences. We will reply with a written workshop quote. [Response time to be confirmed]',
  ctaButtonLabel: 'Request a Commission',
  ctaButtonHref: '/commissions',
};

export const SAMPLE_WORKSHOPS: SampleWorkshop[] = [
  {
    id: 'workshop-metal',
    name: 'Sample Metal Foundry Partner',
    disciplineLine: 'Hand-raised copper & lost-wax cast metalwork',
    summary:
      'Sample profile: specialists in heavy-gauge vessels, repoussé wall reliefs, and figurative lost-wax casting.',
    imageSrc: '/images/placeholder-workshop-foundry.svg',
    imageAlt: 'Placeholder studio card for sample metalworking workshop',
    imageWidth: 640,
    imageHeight: 400,
    permissionLabel: 'Permission-based story',
    isSamplePreview: true,
  },
  {
    id: 'workshop-timber',
    name: 'Sample Timber Carving Studio',
    disciplineLine: 'Architectural woodcarving · Seasoned sal & walnut',
    summary:
      'Sample profile: carving seasoned Himalayan walnut and sal timber into lattice screens, columns, and relief panels.',
    imageSrc: '/images/placeholder-workshop-timber.svg',
    imageAlt: 'Placeholder studio card for sample woodcarving workshop',
    imageWidth: 640,
    imageHeight: 400,
    permissionLabel: 'Permission-based story',
    isSamplePreview: true,
  },
  {
    id: 'workshop-stone',
    name: 'Sample Stone Atelier Partner',
    disciplineLine: 'Hand-chiselled stone sculpture & architectural plinths',
    summary:
      'Sample profile: chiselling fine-grain valley stone into guardian sculptures, honed plinths, and courtyard vessels.',
    imageSrc: '/images/placeholder-workshop-stone.svg',
    imageAlt: 'Placeholder studio card for sample stone-carving workshop',
    imageWidth: 640,
    imageHeight: 400,
    permissionLabel: 'Permission-based story',
    isSamplePreview: true,
  },
];

export const BRAND_VALUES: BrandValue[] = [
  {
    title: 'Grounded',
    description:
      'Rooted in real Nepali workshops, honest materials, and direct maker relationships.',
  },
  {
    title: 'Crafted',
    description:
      'Every surface is shaped, chased, and finished by hand without mass-production shortcuts.',
  },
  {
    title: 'Considered',
    description:
      'Calm, unhurried enquiry with clear lead times, dimensions, and placement guidance.',
  },
  {
    title: 'Trustworthy',
    description:
      'Written quotes, studio progress updates, and inspection prior to timber crating.',
  },
];
