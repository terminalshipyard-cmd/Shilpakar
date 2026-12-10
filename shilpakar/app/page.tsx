import { CRAFT_SLIDES } from '@/data/slides';
import { resolveSlidesAssets } from '@/lib/assets';
import { Hero } from '@/components/hero/Hero';

export default function HomePage() {
  const resolvedSlides = resolveSlidesAssets(CRAFT_SLIDES);

  return <Hero slides={resolvedSlides} />;
}
