import { ProductCard } from '@/components/product-card';
import { getProducts } from '@/lib/queries';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';

export const dynamic = 'force-dynamic';

const unslugify = (slug: string) => {
    return slug.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const name = unslugify(slug);
  return pageMetadata({
    title: `Buy ${name} Online | Astro Shop`,
    description: `Shop authentic ${name.toLowerCase()} for astrology, healing and spiritual well-being at the Astro Shop.`,
    path: `/astro-shop/category/${slug}`,
    keywords: [`buy ${name.toLowerCase()} online`, `astrology ${name.toLowerCase()}`],
  });
}

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const categoryName = unslugify(slug);
  const products = await getProducts();

  const filteredProducts = products.filter(
    (product) => product.category.toLowerCase().replace(/ /g, '-') === slug
  );

  const uniqueCategories = [...new Set(products.map(p => p.category.toLowerCase().replace(/ /g, '-')))];
  if(!uniqueCategories.includes(slug)){
      notFound();
  }

  return (
    <div className="container mx-auto py-8 px-4 md:px-6">
      <div className="flex items-center mb-6">
          <Link href="/astro-shop">
              <Button variant="ghost" size="icon" className="mr-2">
                  <ArrowLeft />
              </Button>
          </Link>
          <h1 className="text-3xl font-bold font-headline">Shop by Category: {categoryName}</h1>
      </div>

      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 text-muted-foreground">
            <p className="text-lg">No products found in the "{categoryName}" category.</p>
            <Link href="/astro-shop" className="mt-4 inline-block">
                <Button>Back to Shop</Button>
            </Link>
        </div>
      )}
    </div>
  );
}
