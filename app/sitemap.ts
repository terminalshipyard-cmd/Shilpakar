import type { MetadataRoute } from 'next';
import { PRODUCTS } from '@/data/products';

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://shilpakar.example';

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    '',
    '/catalogue',
    '/commissions',
    '/about',
    '/enquire',
    '/privacy',
    '/terms',
    '/faq',
    '/shipping-returns',
    '/contact',
  ].map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: route === '' ? 1 : route === '/catalogue' ? 0.9 : 0.7,
  }));

  const productRoutes = PRODUCTS.map((product) => ({
    url: `${BASE_URL}/catalogue/${product.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }));

  return [...staticRoutes, ...productRoutes];
}
