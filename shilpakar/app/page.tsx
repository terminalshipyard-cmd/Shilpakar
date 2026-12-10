import { CRAFT_SLIDES } from '@/data/slides';
import { resolveSlidesAssets } from '@/lib/assets';
import { PageShell } from '@/components/layout/PageShell';
import { Header } from '@/components/layout/Header';
import { Hero } from '@/components/hero/Hero';
import { Footer } from '@/components/layout/Footer';

export default function HomePage() {
  const resolvedSlides = resolveSlidesAssets(CRAFT_SLIDES);

  return (
    <PageShell framed>
      <Header />
      <Hero slides={resolvedSlides} />
      <Footer />
    </PageShell>
  );
}
