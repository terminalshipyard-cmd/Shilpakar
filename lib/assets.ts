import fs from 'node:fs';
import path from 'node:path';
import type { CraftSlide } from '@/data/slides';
import { PRODUCTS, type Product, type ProductImage } from '@/data/products';

export interface ResolvedSlide extends CraftSlide {
  /** Resolved local image path guaranteed to exist in public/ */
  resolvedImagePath: string;
  /** True when the image already has a transparent background (e.g. .webp cutout or .svg) */
  isTransparentCutout: boolean;
  /** True only when the configured .glb file actually exists under public/ */
  hasModel: boolean;
}

export interface ResolvedProduct extends Product {
  /** Resolved local images guaranteed to exist in public/ */
  resolvedImages: ProductImage[];
  /** True only when the configured .glb file actually exists under public/ */
  hasModel: boolean;
}

function publicFileExists(publicRelativePath: string): boolean {
  const cleanRel = publicRelativePath.replace(/^\/+/, '');
  const fullPath = path.join(process.cwd(), 'public', cleanRel);
  return fs.existsSync(fullPath);
}

/**
 * Resolves local image and optional 3D model availability at build/server time
 * so the client never performs speculative runtime fetches that cause 404 errors.
 */
export function resolveSlidesAssets(slides: CraftSlide[]): ResolvedSlide[] {
  return slides.map((slide) => {
    let resolvedImagePath = slide.imagePath;
    let isTransparentCutout =
      slide.imagePath.endsWith('.webp') || slide.imagePath.endsWith('.svg');

    if (slide.id === 'stone') {
      if (publicFileExists('/images/manjushri-cutout.webp')) {
        resolvedImagePath = '/images/manjushri-cutout.webp';
        isTransparentCutout = true;
      } else if (publicFileExists('/images/manjushri.png')) {
        resolvedImagePath = '/images/manjushri.png';
        isTransparentCutout = false;
      } else if (publicFileExists('/images/manjushri.jpg')) {
        resolvedImagePath = '/images/manjushri.jpg';
        isTransparentCutout = false;
      } else {
        resolvedImagePath = '/images/placeholder-manjushri.svg';
        isTransparentCutout = true;
      }
    } else if (!publicFileExists(slide.imagePath)) {
      resolvedImagePath = '/images/placeholder-manjushri.svg';
      isTransparentCutout = true;
    }

    const hasModel = Boolean(slide.modelPath && publicFileExists(slide.modelPath));

    return {
      ...slide,
      resolvedImagePath,
      isTransparentCutout,
      hasModel,
    };
  });
}

function resolveProductImages(product: Product): ProductImage[] {
  const existing = product.images.filter((img) => publicFileExists(img.src));
  if (existing.length > 0) return existing;

  return [
    {
      src: '/images/placeholder-manjushri.svg',
      alt: product.name,
      width: 380,
      height: 480,
      isTransparentCutout: true,
      label: 'Placeholder',
    },
  ];
}

export function resolveProductsAssets(products: Product[] = PRODUCTS): ResolvedProduct[] {
  return products.map((product) => ({
    ...product,
    resolvedImages: resolveProductImages(product),
    hasModel: Boolean(product.modelPath && publicFileExists(product.modelPath)),
  }));
}

export function resolveProductBySlug(slug: string): ResolvedProduct | null {
  const product = PRODUCTS.find((p) => p.slug === slug);
  if (!product) return null;
  return {
    ...product,
    resolvedImages: resolveProductImages(product),
    hasModel: Boolean(product.modelPath && publicFileExists(product.modelPath)),
  };
}
