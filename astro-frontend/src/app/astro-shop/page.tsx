import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { ProductCard } from '@/components/product-card';
import { PageHero } from '@/components/celestial/page-hero';
import { SectionHeader } from '@/components/celestial/section-header';
import { getProducts } from '@/lib/queries';
import type { Product } from '@/lib/types';
import {
  Gem,
  Heart,
  Shield,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  ShoppingBag,
} from 'lucide-react';

const categories = [
  { name: 'Bracelets', icon: Gem, href: '/astro-shop/category/bracelets' },
  { name: 'Rudraksha', icon: Sparkles, href: '/astro-shop/category/rudraksha' },
  { name: 'Yantras', icon: Shield, href: '/astro-shop/category/yantras' },
  { name: 'Gemstones', icon: Gem, href: '/astro-shop/category/gemstones' },
  { name: 'Pendants', icon: Heart, href: '/astro-shop/category/pendants' },
  { name: 'Dome Trees', icon: Sparkles, href: '/astro-shop/category/dome-trees' },
];

const purposes = [
    { name: 'Money Magnet', href: '/astro-shop/purpose/money', icon: Sparkles },
    { name: 'Healing', href: '/astro-shop/purpose/healing', icon: Heart },
    { name: 'Love & Relationship', href: '/astro-shop/purpose/love', icon: Heart },
    { name: 'Protection', href: '/astro-shop/purpose/protection', icon: ShieldCheck },
];

export const dynamic = 'force-dynamic';

export default async function AstroShopPage() {
  const featuredProducts = (await getProducts()).slice(0, 6);

  return (
    <div className="bg-background">
      <PageHero
        eyebrow="Astro Shop"
        title="Siddh From"
        highlight="Kashi"
        icon={ShoppingBag}
        subtitle="with 11,000 Mahamrityunjay Jaap. Energized items for spiritual growth and well-being."
      >
        <a href="#featured" className="inline-block">
          <Button size="lg">Shop Now</Button>
        </a>
      </PageHero>

      <div className="container mx-auto px-4 pb-12 md:px-6 md:pb-20">
        {/* Banner */}
        <section className="mb-10 md:mb-16">
          <div className="relative overflow-hidden rounded-[28px] border shadow-[var(--shadow-soft)]">
            <Image
              src="/mc.jpg"
              alt="Siddh From Kashi"
              width={1200}
              height={400}
              className="h-[180px] w-full object-cover md:h-[360px]"
              data-ai-hint="spiritual products"
            />
          </div>
        </section>

        {/* Categories Section */}
        <section className="mb-10 md:mb-16">
          <SectionHeader eyebrow="Browse" title={<>Shop by <span className="text-gold">Category</span></>} />
          <div className="grid grid-cols-2 gap-3 md:grid-cols-6 md:gap-5">
            {categories.map((category) => (
              <Link href={category.href} key={category.name} className="m3-card-link press block">
                <div className="m3-card flex h-full min-h-[4.5rem] items-center gap-3 p-3 md:flex-col md:justify-center md:gap-2 md:px-2 md:py-6 md:text-center">
                  <span className="icon-tile h-10 w-10 shrink-0 md:h-14 md:w-14">
                    <category.icon className="h-5 w-5 md:h-7 md:w-7" aria-hidden="true" />
                  </span>
                  <p className="min-w-0 text-sm font-bold leading-tight">{category.name}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Shop by Purpose Section */}
        <section className="mb-10 md:mb-16">
          <SectionHeader eyebrow="Intentions" title={<>Shop by <span className="text-gold">Purpose</span></>} />
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-5">
            {purposes.map((purpose) => (
              <Link href={purpose.href} key={purpose.name} className="m3-card-link press block">
                <div className="m3-card flex h-full min-h-[4.5rem] items-center gap-3 p-3 md:gap-4 md:p-5">
                  <span className="icon-tile h-10 w-10 shrink-0 md:h-12 md:w-12">
                    <purpose.icon className="h-5 w-5 md:h-6 md:w-6" aria-hidden="true" />
                  </span>
                  <p className="min-w-0 break-words text-sm font-bold leading-snug md:text-base">{purpose.name}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Featured Products */}
        <section id="featured" className="scroll-mt-24">
          <div className="flex items-end justify-between gap-4">
            <SectionHeader align="left" eyebrow="Handpicked" title={<>Featured <span className="text-gold">Products</span></>} />
            <Button variant="ghost" className="mb-6 shrink-0 font-bold text-[hsl(var(--gold-ink))] md:mb-8">
              View All <ArrowRight className="ml-1 h-4 w-4" />
            </Button>
          </div>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-6 lg:grid-cols-4">
            {featuredProducts.map((product: Product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
