'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { BackButton } from '@/components/celestial/back-button';
import {
  ShoppingCart,
  Star,
  ShieldCheck,
  Truck,
  Package,
  CheckCircle2,
  Sparkles,
  HandHeart,
} from 'lucide-react';
import { useCart } from '@/hooks/use-cart';
import Link from 'next/link';
import type { Product } from '@/lib/types';
import { cn } from '@/lib/utils';

interface ProductDetailProps {
  product: Product;
  relatedProducts: Product[];
}

export function ProductDetail({ product, relatedProducts }: ProductDetailProps) {
  const { addToCart } = useCart();
  const [activeImage, setActiveImage] = useState(0);
  const images = product.images;
  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <>
    <div className="relative isolate overflow-hidden">
      <div className="aurora" />
      <div className="container mx-auto px-4 pb-32 pt-4 md:px-6 md:pb-20 md:pt-8">
        <BackButton fallback="/astro-shop" className="-ml-3 mb-2" />

        <div className="grid gap-6 md:grid-cols-2 md:gap-10 lg:gap-14">
          {/* Product Image */}
          <div className="min-w-0">
            <div className="overflow-hidden rounded-[28px] border bg-card shadow-[var(--shadow-soft)]">
              <Image
                src={images[activeImage] ?? product.images[0]}
                alt={product.name}
                width={600}
                height={600}
                className="aspect-square w-full object-cover"
                data-ai-hint="product photo"
                priority
              />
            </div>
            {images.length > 1 && (
              <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
                {images.map((src, i) => (
                  <button
                    key={src + i}
                    type="button"
                    onClick={() => setActiveImage(i)}
                    aria-label={`Show image ${i + 1}`}
                    aria-pressed={activeImage === i}
                    className={cn(
                      'press h-16 w-16 shrink-0 overflow-hidden rounded-xl border-2 md:h-20 md:w-20',
                      activeImage === i ? 'border-primary' : 'border-transparent opacity-70 hover:opacity-100'
                    )}
                  >
                    <Image src={src} alt="" width={80} height={80} className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Details */}
          <div className="min-w-0">
            <p className="eyebrow">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" /> {product.category}
            </p>
            <h1 className="mt-2 break-words font-headline text-[1.75rem] font-extrabold leading-tight tracking-tight md:text-4xl">
              {product.name}
            </h1>
            <div className="mt-2 flex items-center gap-2">
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`h-5 w-5 ${
                      i < Math.round(product.rating)
                        ? 'fill-yellow-500 text-yellow-500'
                        : 'text-muted-foreground/30'
                    }`}
                  />
                ))}
              </div>
              <span className="text-sm text-muted-foreground">
                ({product.reviews} reviews)
              </span>
            </div>

            {/* Price block */}
            <div className="mt-5 rounded-2xl bg-[hsl(var(--gold-soft))]/40 p-4 md:p-5">
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <span className="font-headline text-4xl font-extrabold text-gold">₹{product.price}</span>
                {product.originalPrice && (
                  <>
                    <span className="text-lg text-muted-foreground line-through">
                      ₹{product.originalPrice}
                    </span>
                    <span className="rounded-full bg-[hsl(var(--night))] px-2.5 py-0.5 text-xs font-bold text-primary">
                      {discount}% OFF
                    </span>
                  </>
                )}
              </div>
            </div>

            <p className="mt-5 text-base leading-relaxed text-muted-foreground">{product.description}</p>

            <div className="mt-6 hidden md:block">
              <Button size="lg" className="glow w-full" onClick={() => addToCart(product)}>
                <ShoppingCart className="mr-2 h-5 w-5" /> Add to Cart
              </Button>
            </div>

            <div className="mt-6 grid grid-cols-3 gap-2 md:gap-3">
              {[
                { icon: ShieldCheck, label: '7 Day Returns' },
                { icon: Truck, label: 'Free Delivery' },
                { icon: Package, label: 'Secure Packaging' },
              ].map(({ icon: Icon, label }) => (
                <div key={label} className="m3-card flex flex-col items-center gap-2 p-3 text-center">
                  <span className="icon-tile h-10 w-10">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="text-xs font-semibold leading-tight md:text-sm">{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* More Details */}
        <section className="mt-10 md:mt-16">
          <h2 className="mb-4 font-headline text-2xl font-extrabold md:text-3xl">Product Details</h2>
          <div className="grid gap-4 md:grid-cols-2 md:gap-6">
            <div className="m3-card p-5 md:p-6">
              <p className="eyebrow">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" /> Benefits
              </p>
              <ul className="mt-3 space-y-2.5">
                {product.benefits.map((benefit, i) => (
                  <li key={i} className="flex gap-3 text-sm leading-relaxed md:text-base">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[hsl(var(--gold-ink))]" aria-hidden="true" />
                    <span className="min-w-0 text-muted-foreground">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="m3-card p-5 md:p-6">
              <p className="eyebrow">
                <HandHeart className="h-3.5 w-3.5" aria-hidden="true" /> How to Wear/Use
              </p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground md:text-base">{product.howToWear}</p>
            </div>
          </div>
        </section>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section className="mt-10 md:mt-16">
            <h2 className="mb-4 font-headline text-2xl font-extrabold md:mb-6 md:text-3xl">You Might Also Like</h2>
            <div className="rail -mx-4 px-4 pb-1 [grid-auto-columns:44%] md:mx-0 md:grid-flow-row md:grid-cols-4 md:gap-6 md:px-0">
              {relatedProducts.map(related => (
                <Link href={`/astro-shop/${related.id}`} key={related.id} className="m3-card-link press group block min-w-0">
                  <div className="m3-card h-full overflow-hidden p-2 md:p-3">
                    <div className="aspect-square overflow-hidden rounded-xl bg-muted">
                      <Image
                        src={related.images[0]}
                        alt={related.name}
                        width={300}
                        height={300}
                        className="h-full w-full object-cover transition-transform group-hover:scale-105"
                        data-ai-hint="product photo"
                      />
                    </div>
                    <div className="px-1 pt-2.5">
                      <h3 className="line-clamp-2 text-sm font-semibold leading-snug">{related.name}</h3>
                      <p className="mt-1 font-headline font-extrabold text-[hsl(var(--gold-ink))]">₹{related.price}</p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>

      {/* Phone: sticky add-to-cart bar above the bottom nav */}
      <div className="glass fixed inset-x-0 bottom-[calc(var(--m-nav-h)+env(safe-area-inset-bottom))] z-40 flex items-center gap-3 rounded-none border-x-0 border-b-0 px-4 py-3 md:hidden">
        <div className="min-w-0 flex-1">
          <p className="truncate text-xs text-muted-foreground">{product.name}</p>
          <p className="flex items-baseline gap-2">
            <span className="font-headline text-xl font-extrabold text-[hsl(var(--gold-ink))]">₹{product.price}</span>
            {product.originalPrice && (
              <span className="text-xs text-muted-foreground line-through">₹{product.originalPrice}</span>
            )}
          </p>
        </div>
        <Button size="lg" className="shrink-0" onClick={() => addToCart(product)}>
          <ShoppingCart className="mr-2 h-5 w-5" /> Add to Cart
        </Button>
      </div>
    </>
  );
}
