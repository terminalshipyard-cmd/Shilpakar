import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PRODUCTS } from '@/data/products';
import { resolveProductBySlug, resolveProductsAssets } from '@/lib/assets';
import { ProductDetailClient } from '@/components/catalogue/ProductDetailClient';

export const dynamicParams = false;

export function generateStaticParams() {
  return PRODUCTS.map((product) => ({
    slug: product.slug,
  }));
}

interface ProductPageProps {
  params: { slug: string };
}

export function generateMetadata({ params }: ProductPageProps): Metadata {
  const product = resolveProductBySlug(params.slug);
  if (!product) {
    return {
      title: 'Piece Not Found — Shilpakar',
    };
  }

  const primaryImage = product.resolvedImages[0];
  const title = `${product.name} — Shilpakar`;

  return {
    title,
    description: product.description,
    openGraph: {
      title,
      description: product.description,
      images: [
        {
          url: primaryImage.src,
          width: primaryImage.width,
          height: primaryImage.height,
          alt: primaryImage.alt,
        },
      ],
    },
  };
}

export default function ProductDetailPage({ params }: ProductPageProps) {
  const product = resolveProductBySlug(params.slug);
  if (!product) {
    notFound();
  }

  const allResolved = resolveProductsAssets();
  const relatedProducts = allResolved
    .filter(
      (item) => item.collection === product.collection && item.slug !== product.slug,
    )
    .slice(0, 3);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.description,
    sku: product.slug,
    category: product.collection,
    material: product.material,
    image: product.resolvedImages.map((img) => img.src),
    offers: {
      '@type': 'Offer',
      priceCurrency: product.currency,
      price: product.price,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ProductDetailClient product={product} relatedProducts={relatedProducts} />
    </>
  );
}
