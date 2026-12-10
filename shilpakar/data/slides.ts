export interface CraftSlide {
  id: 'stone' | 'wood' | 'copper';
  /** Short visible label in pagination */
  label: string;
  /** Descriptive accessible tab label */
  ariaLabel: string;
  /** Local image path under public/ */
  imagePath: string;
  /** Intrinsic width for next/image to prevent CLS */
  imageWidth: number;
  /** Intrinsic height for next/image to prevent CLS */
  imageHeight: number;
  /** Accessible image alt text */
  alt: string;
  /** Two-line hero description */
  description: string;
  /** Top-left stop of the notched circle gradient */
  gradientFrom: string;
  /** Bottom-right stop of the notched circle gradient */
  gradientTo: string;
  /** Optional local .glb model path under public/ (max ~5 MB recommended) */
  modelPath?: string;
  /** Must be set true only after workshop, material, and copy verification */
  verified: boolean;
  /** Marks placeholder visuals pending studio photography */
  isPlaceholder?: boolean;
}

/**
 * PRE-PUBLISH CHECKLIST (Section 6):
 * 1. Before publishing, confirm with the workshop that the Manjushri photo and
 *    piece may be shown publicly.
 * 2. Check whether export of religious/cultural statues from Nepal requires
 *    additional government permits or clearance documentation.
 * 3. TODO (Material verification): Confirm the exact material of the Manjushri
 *    piece. design/hero.html described it as "gilt-bronze" in alt text while the
 *    first slide was labelled "Stone". Visual inspection of the provided photo
 *    suggests cast metal (gilt-bronze with turquoise and coral inlay). Do not
 *    claim stone or bronze in visible copy until confirmed; if confirmed as
 *    metal, move this piece to the Copper / Metalwork slide.
 */
export const CRAFT_SLIDES: CraftSlide[] = [
  {
    id: 'stone',
    label: 'Stone',
    ariaLabel: 'Stonework',
    // Resolved at build/server time in lib/assets.ts: prefers manjushri-cutout.webp -> manjushri.png/.jpg -> fallback placeholder
    imagePath: '/images/manjushri-cutout.webp',
    imageWidth: 740,
    imageHeight: 940,
    // TODO: Confirm exact material with workshop before mentioning material in alt text or visible copy.
    alt: 'Contemporary Manjushri sculpture',
    description:
      'Contemporary sculpture shaped and finished by hand in independent Nepali workshops for private residences and international interiors.',
    gradientFrom: '#B08D57',
    gradientTo: '#A8492E',
    // Optional 3D model path; verified against filesystem at build/server time before enabling 3D mode.
    modelPath: '/models/manjushri.glb',
    verified: false,
    isPlaceholder: false,
  },
  {
    id: 'wood',
    label: 'Wood',
    ariaLabel: 'Woodcarving',
    // PLACEHOLDER: Neutral carved walnut panel cut-out until real photography is provided.
    imagePath: '/images/placeholder-wood-panel.svg',
    imageWidth: 740,
    imageHeight: 940,
    alt: 'Placeholder illustration of a contemporary carved walnut panel',
    description:
      'Architectural woodcarving shaped from seasoned walnut and timber by independent artisans in Nepal for bespoke interior commissions.',
    gradientFrom: '#8B6B4A',
    gradientTo: '#B08D57',
    verified: false,
    isPlaceholder: true,
  },
  {
    id: 'copper',
    label: 'Copper',
    ariaLabel: 'Copperwork',
    // PLACEHOLDER: Neutral hammered copper vessel cut-out until real photography is provided.
    imagePath: '/images/placeholder-copper-vessel.svg',
    imageWidth: 740,
    imageHeight: 940,
    alt: 'Placeholder illustration of a hand-raised hammered copper vessel',
    description:
      'Hand-raised copperwork shaped over wooden stakes by artisans in Nepal, bringing warm metallic tone to private collections and interiors.',
    gradientFrom: '#A8492E',
    gradientTo: '#8B6B4A',
    verified: false,
    isPlaceholder: true,
  },
];
