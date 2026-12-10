export type CraftCollection = 'Stonework' | 'Woodcarving' | 'Copperwork';

export type MaterialFilterCategory =
  | 'Lost-wax cast bronze'
  | 'Heavy-gauge copper'
  | 'Seasoned sal & walnut'
  | 'Carved stone';

export type SizeCategory = 'tabletop' | 'gallery' | 'architectural';

export type LeadTimeBucket = '2–3 weeks' | '4–6 weeks' | '8–10 weeks';

export type ProvenanceStatus = 'verified' | 'to-confirm';

export interface ProductImage {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** True when the asset has a transparent background (cutout .webp or .svg) */
  isTransparentCutout: boolean;
  /** Optional short label for detail thumbnails */
  label?: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  collection: CraftCollection;
  material: string;
  materialFilter: MaterialFilterCategory;
  dimensions: string;
  sizeCategory: SizeCategory;
  weight: string;
  price: number;
  currency: 'USD';
  leadTime: LeadTimeBucket;
  leadTimeWeeks: number;
  careNotes: string;
  description: string;
  images: ProductImage[];
  /** Optional local .glb path under public/models/ */
  modelPath?: string;
  provenance: ProvenanceStatus;
  /** True until workshop records, materials, and photography are finalized */
  isSamplePreview: boolean;
}

export const COLLECTION_FILTERS: ReadonlyArray<{
  value: 'all' | CraftCollection;
  label: string;
}> = [
  { value: 'all', label: 'All disciplines' },
  { value: 'Copperwork', label: 'Copperwork' },
  { value: 'Woodcarving', label: 'Woodcarving' },
  { value: 'Stonework', label: 'Stonework' },
];

export const MATERIAL_FILTERS: ReadonlyArray<MaterialFilterCategory> = [
  'Lost-wax cast bronze',
  'Heavy-gauge copper',
  'Seasoned sal & walnut',
  'Carved stone',
];

export const SIZE_FILTERS: ReadonlyArray<{
  value: SizeCategory;
  label: string;
}> = [
  { value: 'tabletop', label: 'Tabletop (under 35 cm)' },
  { value: 'gallery', label: 'Gallery (35–65 cm)' },
  { value: 'architectural', label: 'Architectural (over 65 cm)' },
];

export const PRICE_FILTERS: ReadonlyArray<{
  value: 'under-2000' | '2000-4000' | 'over-4000';
  label: string;
}> = [
  { value: 'under-2000', label: 'Under $2,000' },
  { value: '2000-4000', label: '$2,000 – $4,000' },
  { value: 'over-4000', label: 'Over $4,000' },
];

export const LEAD_TIME_FILTERS: ReadonlyArray<LeadTimeBucket> = [
  '2–3 weeks',
  '4–6 weeks',
  '8–10 weeks',
];

export const PRODUCTS: Product[] = [
  {
    id: 'manjushri-gilt-bronze',
    slug: 'manjushri-gilt-bronze',
    name: 'Manjushri — Hand-Cast Sculpture',
    collection: 'Copperwork',
    material:
      'Cast metal with gilt finish and stone inlay (material pending workshop confirmation)',
    materialFilter: 'Lost-wax cast bronze',
    dimensions: '38 × 26 × 16 cm (15 × 10.2 × 6.3 in)',
    sizeCategory: 'gallery',
    weight: '6.4 kg',
    price: 3400,
    currency: 'USD',
    leadTime: '4–6 weeks',
    leadTimeWeeks: 5,
    careNotes: 'Dust with a dry soft cloth; keep away from moisture and abrasive polish.',
    description:
      'Contemporary figurative sculpture finished by hand in an independent Nepali workshop. Sample specification shown for design preview.',
    images: [
      {
        src: '/images/manjushri-cutout.webp',
        alt: 'Contemporary Manjushri sculpture — primary studio cut-out view',
        width: 974,
        height: 969,
        isTransparentCutout: true,
        label: 'Primary view',
      },
      {
        src: '/images/placeholder-brass-mandala.svg',
        alt: 'Placeholder surface finish detail for hand-chased metalwork',
        width: 380,
        height: 480,
        isTransparentCutout: true,
        label: 'Surface study (placeholder)',
      },
      {
        src: '/images/placeholder-copper-vessel.svg',
        alt: 'Placeholder patina study for contemporary Nepali metalwork',
        width: 380,
        height: 480,
        isTransparentCutout: true,
        label: 'Patina note (placeholder)',
      },
    ],
    modelPath: '/models/manjushri.glb',
    provenance: 'to-confirm',
    isSamplePreview: true,
  },
  {
    id: 'sal-wood-column',
    slug: 'sal-wood-architectural-column',
    name: 'Sal Wood Architectural Column',
    collection: 'Woodcarving',
    material: 'Hand-carved seasoned sal wood on brass plinth',
    materialFilter: 'Seasoned sal & walnut',
    dimensions: '112 × 28 × 28 cm (44.1 × 11 × 11 in)',
    sizeCategory: 'architectural',
    weight: '24.0 kg',
    price: 4600,
    currency: 'USD',
    leadTime: '8–10 weeks',
    leadTimeWeeks: 9,
    careNotes:
      'Keep out of direct radiators or excessive humidity; wipe with a dry cotton cloth.',
    description:
      'Spiral-carved architectural timber column featuring botanical relief work and a brushed metal collar base. Sample specification shown for design preview.',
    images: [
      {
        src: '/images/sal-wood-column.webp',
        alt: 'Sal Wood Architectural Column on a brushed brass base',
        width: 840,
        height: 1125,
        isTransparentCutout: false,
        label: 'Full elevation',
      },
      {
        src: '/images/placeholder-wood-panel.svg',
        alt: 'Placeholder illustration of complementary architectural woodcarving relief',
        width: 380,
        height: 480,
        isTransparentCutout: true,
        label: 'Relief study (placeholder)',
      },
    ],
    provenance: 'to-confirm',
    isSamplePreview: true,
  },
  {
    id: 'guardian-stone-lion',
    slug: 'guardian-stone-lion',
    name: 'Guardian Stone Lion',
    collection: 'Stonework',
    material: 'Hand-chiselled grey valley stone',
    materialFilter: 'Carved stone',
    dimensions: '54 × 32 × 28 cm (21.3 × 12.6 × 11 in)',
    sizeCategory: 'gallery',
    weight: '38.5 kg',
    price: 4800,
    currency: 'USD',
    leadTime: '8–10 weeks',
    leadTimeWeeks: 9,
    careNotes:
      'Suitable for covered courtyards or interior plinths; brush gently with a soft bristle brush.',
    description:
      'Hand-carved architectural guardian sculpture with chiselled mane planes and an integral base. Sample specification shown for design preview.',
    images: [
      {
        src: '/images/placeholder-stone-sculpture.svg',
        alt: 'Placeholder illustration of a carved guardian stone lion',
        width: 380,
        height: 480,
        isTransparentCutout: true,
        label: 'Front elevation (placeholder)',
      },
      {
        src: '/images/placeholder-stone-plinth.svg',
        alt: 'Placeholder illustration of matching honed stone base proportion',
        width: 380,
        height: 480,
        isTransparentCutout: true,
        label: 'Base study (placeholder)',
      },
    ],
    provenance: 'to-confirm',
    isSamplePreview: true,
  },
  {
    id: 'hammered-copper-amphora',
    slug: 'hammered-copper-amphora',
    name: 'Hand-Raised Copper Amphora',
    collection: 'Copperwork',
    material: 'Heavy-gauge hand-hammered copper',
    materialFilter: 'Heavy-gauge copper',
    dimensions: '46 × 24 × 24 cm (18.1 × 9.4 × 9.4 in)',
    sizeCategory: 'gallery',
    weight: '4.2 kg',
    price: 1850,
    currency: 'USD',
    leadTime: '2–3 weeks',
    leadTimeWeeks: 3,
    careNotes:
      'Unlacquered copper develops natural patina over time; dust dry and avoid acidic cleaners.',
    description:
      'Vessel raised over wooden stakes from heavy sheet copper with subtle repoussé collar bands. Sample specification shown for design preview.',
    images: [
      {
        src: '/images/placeholder-copper-vessel.svg',
        alt: 'Placeholder illustration of a hand-raised hammered copper amphora',
        width: 380,
        height: 480,
        isTransparentCutout: true,
        label: 'Vessel profile (placeholder)',
      },
      {
        src: '/images/placeholder-brass-mandala.svg',
        alt: 'Placeholder illustration of warm metallic finish comparison',
        width: 380,
        height: 480,
        isTransparentCutout: true,
        label: 'Surface tone (placeholder)',
      },
    ],
    provenance: 'to-confirm',
    isSamplePreview: true,
  },
  {
    id: 'repousse-brass-mandala',
    slug: 'repousse-brass-wall-mandala',
    name: 'Repoussé Brass Wall Relief',
    collection: 'Copperwork',
    material: 'Hand-chased sheet brass and copper inset',
    materialFilter: 'Heavy-gauge copper',
    dimensions: '60 × 60 × 6 cm (23.6 × 23.6 × 2.4 in)',
    sizeCategory: 'gallery',
    weight: '5.8 kg',
    price: 2600,
    currency: 'USD',
    leadTime: '4–6 weeks',
    leadTimeWeeks: 5,
    careNotes: 'Mount on solid wall anchors; dust lightly with a soft dry brush.',
    description:
      'Geometric architectural wall relief chased from heavy brass sheet with a central terracotta-patinated medallion. Sample specification shown for design preview.',
    images: [
      {
        src: '/images/placeholder-brass-mandala.svg',
        alt: 'Placeholder illustration of a geometric repousse brass wall relief',
        width: 380,
        height: 480,
        isTransparentCutout: true,
        label: 'Front view (placeholder)',
      },
      {
        src: '/images/placeholder-copper-vessel.svg',
        alt: 'Placeholder illustration of complementary copper patina',
        width: 380,
        height: 480,
        isTransparentCutout: true,
        label: 'Finish note (placeholder)',
      },
    ],
    provenance: 'to-confirm',
    isSamplePreview: true,
  },
  {
    id: 'carved-stone-plinth',
    slug: 'carved-stone-plinth',
    name: 'Honed Stone Architectural Plinth',
    collection: 'Stonework',
    material: 'Honed grey granite with bevelled reveal',
    materialFilter: 'Carved stone',
    dimensions: '42 × 28 × 28 cm (16.5 × 11 × 11 in)',
    sizeCategory: 'gallery',
    weight: '31.0 kg',
    price: 2150,
    currency: 'USD',
    leadTime: '2–3 weeks',
    leadTimeWeeks: 3,
    careNotes: 'Wipe with a damp cloth and dry promptly; avoid acidic stone cleaners.',
    description:
      'Monolithic display plinth dressed by hand with subtle recessed shadow lines for gallery and residential sculpture placement. Sample specification shown for design preview.',
    images: [
      {
        src: '/images/placeholder-stone-plinth.svg',
        alt: 'Placeholder illustration of a honed grey granite plinth',
        width: 380,
        height: 480,
        isTransparentCutout: true,
        label: 'Plinth elevation (placeholder)',
      },
      {
        src: '/images/placeholder-stone-sculpture.svg',
        alt: 'Placeholder illustration showing stonework finish pairing',
        width: 380,
        height: 480,
        isTransparentCutout: true,
        label: 'Pairing study (placeholder)',
      },
    ],
    provenance: 'to-confirm',
    isSamplePreview: true,
  },
  {
    id: 'walnut-lattice-panel',
    slug: 'carved-walnut-lattice-panel',
    name: 'Carved Walnut Lattice Panel',
    collection: 'Woodcarving',
    material: 'Seasoned Himalayan walnut with natural oil finish',
    materialFilter: 'Seasoned sal & walnut',
    dimensions: '78 × 46 × 4.5 cm (30.7 × 18.1 × 1.8 in)',
    sizeCategory: 'architectural',
    weight: '9.2 kg',
    price: 2950,
    currency: 'USD',
    leadTime: '4–6 weeks',
    leadTimeWeeks: 5,
    careNotes:
      'Dust with a soft cloth; reapply food-safe natural tung oil sparingly if dry.',
    description:
      'Wall-mounted or recessed timber screen featuring a geometric lotus medallion over fluted vertical relief. Sample specification shown for design preview.',
    images: [
      {
        src: '/images/placeholder-wood-panel.svg',
        alt: 'Placeholder illustration of a carved walnut architectural panel',
        width: 380,
        height: 480,
        isTransparentCutout: true,
        label: 'Panel view (placeholder)',
      },
      {
        src: '/images/sal-wood-column.webp',
        alt: 'Carved timber grain and patina reference',
        width: 840,
        height: 1125,
        isTransparentCutout: false,
        label: 'Timber detail',
      },
    ],
    provenance: 'to-confirm',
    isSamplePreview: true,
  },
  {
    id: 'tabletop-timber-vessel',
    slug: 'carved-walnut-tabletop-form',
    name: 'Fluted Walnut Tabletop Form',
    collection: 'Woodcarving',
    material: 'Hand-gouged seasoned walnut',
    materialFilter: 'Seasoned sal & walnut',
    dimensions: '28 × 18 × 18 cm (11 × 7.1 × 7.1 in)',
    sizeCategory: 'tabletop',
    weight: '2.6 kg',
    price: 1250,
    currency: 'USD',
    leadTime: '2–3 weeks',
    leadTimeWeeks: 3,
    careNotes: 'Dry interior display only; dust with a clean microfibre cloth.',
    description:
      'Compact sculptural timber study carved from a single seasoned block with subtle vertical fluting. Sample specification shown for design preview.',
    images: [
      {
        src: '/images/placeholder-wood-panel.svg',
        alt: 'Placeholder illustration of a carved walnut sculptural form',
        width: 380,
        height: 480,
        isTransparentCutout: true,
        label: 'Front study (placeholder)',
      },
    ],
    provenance: 'to-confirm',
    isSamplePreview: true,
  },
  {
    id: 'chiselled-stone-basin',
    slug: 'chiselled-basalt-tabletop-basin',
    name: 'Chiselled Basalt Tabletop Vessel',
    collection: 'Stonework',
    material: 'Hand-dressed dark basalt',
    materialFilter: 'Carved stone',
    dimensions: '22 × 30 × 30 cm (8.7 × 11.8 × 11.8 in)',
    sizeCategory: 'tabletop',
    weight: '11.4 kg',
    price: 1650,
    currency: 'USD',
    leadTime: '4–6 weeks',
    leadTimeWeeks: 5,
    careNotes:
      'Rinse with clean water and dry with a soft towel; avoid abrasive sponges.',
    description:
      'Low architectural stone vessel with a honed rim and hand-tooled exterior flutes. Sample specification shown for design preview.',
    images: [
      {
        src: '/images/placeholder-stone-plinth.svg',
        alt: 'Placeholder illustration of a chiselled basalt vessel',
        width: 380,
        height: 480,
        isTransparentCutout: true,
        label: 'Vessel profile (placeholder)',
      },
    ],
    provenance: 'to-confirm',
    isSamplePreview: true,
  },
];
