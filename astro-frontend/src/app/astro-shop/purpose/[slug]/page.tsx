import { ProductCard } from '@/components/product-card';
import { getProducts } from '@/lib/queries';
import { PackageSearch } from 'lucide-react';
import { PageHero } from '@/components/celestial/page-hero';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';

export const dynamic = 'force-dynamic';

const purposeDisplayNames: Record<string, string> = {
    money: 'Money Magnet',
    healing: 'Healing',
    love: 'Love & Relationship',
    protection: 'Protection',
};

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const name = purposeDisplayNames[slug];
  if (!name) return { title: 'Not found', robots: { index: false } };
  return pageMetadata({
    title: `${name} Gemstones, Bracelets & Yantras`,
    description: `Astrology products chosen for ${name.toLowerCase()}: gemstones, bracelets, rudraksha and yantras from the Astro Shop.`,
    path: `/astro-shop/purpose/${slug}`,
    keywords: [`${name.toLowerCase()} gemstones`, `${name.toLowerCase()} bracelet`],
  });
}

export default async function PurposePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const purposeName = purposeDisplayNames[slug];

  if (!purposeName) {
      notFound();
  }

  const products = await getProducts();
  const filteredProducts = products.filter(
    (product) => product.purpose?.some(p => p.toLowerCase() === slug)
  );

  return (
    <div className="bg-background">
      <PageHero
        back="/astro-shop"
        eyebrow="Shop by Purpose"
        title={purposeName}
        subtitle={`${filteredProducts.length} ${filteredProducts.length === 1 ? 'product' : 'products'}`}
      />

      <div className="container mx-auto px-4 pb-12 md:px-6 md:pb-20">
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-6 lg:grid-cols-4">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="mx-auto flex max-w-md flex-col items-center rounded-2xl border border-dashed p-8 text-center">
            <span className="icon-tile mb-4 h-14 w-14">
              <PackageSearch className="h-7 w-7" aria-hidden="true" />
            </span>
            <p className="text-base text-muted-foreground">No products found for the purpose "{purposeName}".</p>
            <Link href="/astro-shop" className="mt-5 inline-block">
              <Button>Back to Shop</Button>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
