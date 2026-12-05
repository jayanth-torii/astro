import type { MetadataRoute } from 'next';
import { SITE, ZODIAC_SIGNS } from '@/lib/seo';
import { getProducts } from '@/lib/queries';

// Products come from the live API (no-store), so build the sitemap per request.
export const dynamic = 'force-dynamic';

const slugify = (s: string) => s.toLowerCase().replace(/ /g, '-');

/**
 * Only pages a logged-out crawler can open. /tools, /astrologers, /live-sessions and
 * /karma-points redirect to /login in src/middleware.ts, so listing them would only
 * produce "Page with redirect" errors in Search Console.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const url = (path: string) => `${SITE.url}${path}`;

  const staticPages: MetadataRoute.Sitemap = [
    { url: url('/'), lastModified: now, changeFrequency: 'daily', priority: 1 },
    { url: url('/horoscope'), lastModified: now, changeFrequency: 'daily', priority: 0.9 },
    { url: url('/kundli-matching'), lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    { url: url('/astro-shop'), lastModified: now, changeFrequency: 'weekly', priority: 0.8 },
    { url: url('/referral'), lastModified: now, changeFrequency: 'monthly', priority: 0.4 },
  ];

  const horoscopePages: MetadataRoute.Sitemap = Object.keys(ZODIAC_SIGNS).map((sign) => ({
    url: url(`/horoscope/${sign}`),
    lastModified: now,
    changeFrequency: 'daily',
    priority: 0.8,
  }));

  const purposePages: MetadataRoute.Sitemap = ['money', 'healing', 'love', 'protection'].map((slug) => ({
    url: url(`/astro-shop/purpose/${slug}`),
    lastModified: now,
    changeFrequency: 'weekly',
    priority: 0.6,
  }));

  // Products come from the backend API. Cap the wait at 5s so a cold or down backend can never make
  // Google's sitemap fetch time out ("General HTTP error"); the static pages are always served.
  const products = await Promise.race([
    getProducts().catch(() => []),
    new Promise<Awaited<ReturnType<typeof getProducts>>>((resolve) => setTimeout(() => resolve([]), 5000)),
  ]);
  const categories = [...new Set(products.map((p) => slugify(p.category)))];

  const categoryPages: MetadataRoute.Sitemap = categories.map((slug) => ({
    url: url(`/astro-shop/category/${slug}`),
    lastModified: now,
    changeFrequency: 'weekly',
    priority: 0.6,
  }));

  const productPages: MetadataRoute.Sitemap = products.map((p) => ({
    url: url(`/astro-shop/${p.id}`),
    lastModified: now,
    changeFrequency: 'weekly',
    priority: 0.7,
    images: p.images?.filter((i) => /^https?:\/\//.test(i)).slice(0, 1),
  }));

  return [...staticPages, ...horoscopePages, ...purposePages, ...categoryPages, ...productPages];
}
