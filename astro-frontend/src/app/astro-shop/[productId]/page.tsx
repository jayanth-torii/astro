import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { SITE, absoluteUrl, pageMetadata } from '@/lib/seo';
import { getProductById, getProducts } from '@/lib/queries';
import { ProductDetail } from './product-detail';

export const dynamic = 'force-dynamic';

const plain = (s: string, max = 158) => {
  const t = s.replace(/\s+/g, ' ').trim();
  return t.length > max ? `${t.slice(0, max - 1).trimEnd()}…` : t;
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ productId: string }>;
}): Promise<Metadata> {
  const { productId } = await params;
  const product = await getProductById(productId);
  if (!product) return { title: 'Product not found', robots: { index: false } };
  const image = product.images?.find((i) => /^https?:\/\//.test(i) || i.startsWith('/'));
  return pageMetadata({
    title: `${product.name} | Buy ${product.category} Online`,
    description: plain(product.description || `Buy ${product.name} online at the ${SITE.name} Astro Shop.`),
    path: `/astro-shop/${product.id}`,
    keywords: [product.name, product.category, ...(product.purpose ?? [])],
    image,
  });
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ productId: string }>;
}) {
  const { productId } = await params;
  const product = await getProductById(productId);

  if (!product) {
    notFound();
  }

  const relatedProducts = (await getProducts())
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const productJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.description,
    category: product.category,
    image: product.images?.map((i) => (i.startsWith('/') ? absoluteUrl(i) : i)),
    brand: { '@type': 'Brand', name: SITE.name },
    url: absoluteUrl(`/astro-shop/${product.id}`),
    offers: {
      '@type': 'Offer',
      priceCurrency: 'INR',
      price: product.price,
      availability: 'https://schema.org/InStock',
      url: absoluteUrl(`/astro-shop/${product.id}`),
    },
    ...(product.reviews > 0 && product.rating > 0
      ? { aggregateRating: { '@type': 'AggregateRating', ratingValue: product.rating, reviewCount: product.reviews } }
      : {}),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd).replace(/</g, '\\u003c') }}
      />
      <ProductDetail product={product} relatedProducts={relatedProducts} />
    </>
  );
}
