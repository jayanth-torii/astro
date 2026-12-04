'use client';

import type { Product } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Star, ShoppingCart } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { useCart } from '@/hooks/use-cart';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();

  const handleAddToCart = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
  }

  return (
    <div className="m3-card-link group h-full min-w-0">
      <div className="m3-card flex h-full min-w-0 flex-col overflow-hidden p-2 md:p-3">
        <Link href={`/astro-shop/${product.id}`} className="block">
          <div className="relative aspect-square overflow-hidden rounded-xl bg-muted">
            <Image
              src={product.images[0]}
              alt={product.name}
              width={400}
              height={400}
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              data-ai-hint="product photo"
            />
            {product.originalPrice && (
              <div className="absolute left-2 top-2 rounded-full bg-[hsl(var(--night))] px-2 py-0.5 text-xs font-bold text-primary">
                {Math.round(
                  ((product.originalPrice - product.price) /
                    product.originalPrice) *
                    100
                )}
                % OFF
              </div>
            )}
          </div>
        </Link>
        <div className="flex min-w-0 flex-grow flex-col px-1 pt-2.5 md:pt-3">
          <Link href={`/astro-shop/${product.id}`} className="block">
            <h3 className="line-clamp-2 break-words text-sm font-semibold leading-snug md:text-base">{product.name}</h3>
          </Link>
          <div className="mt-1 flex items-center gap-1 text-xs text-muted-foreground md:text-sm">
            <Star className="h-3.5 w-3.5 fill-yellow-500 text-yellow-500" aria-hidden="true" />
            <span className="font-medium text-foreground">{product.rating}</span>
            <span>({product.reviews})</span>
          </div>
          <div className="mt-auto flex flex-wrap items-baseline gap-x-2 pt-2">
            <span className="font-headline text-base font-extrabold text-[hsl(var(--gold-ink))] md:text-lg">₹{product.price}</span>
            {product.originalPrice && (
              <span className="text-xs text-muted-foreground line-through md:text-sm">
                ₹{product.originalPrice}
              </span>
            )}
          </div>
        </div>
        <Button className="mt-2.5 w-full px-3" onClick={handleAddToCart}>
          <ShoppingCart className="mr-1.5 h-4 w-4 shrink-0" />
          <span className="truncate">Add to Cart</span>
        </Button>
      </div>
    </div>
  );
}
