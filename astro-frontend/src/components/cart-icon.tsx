'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ShoppingBag } from 'lucide-react';
import { useCart } from '@/hooks/use-cart';

export function CartIcon() {
  const { itemCount } = useCart();

  return (
    <Link href="/cart" aria-label="View cart">
      <Button variant="ghost" size="icon" className="relative text-white hover:bg-white/10 hover:text-white focus-visible:bg-white/10">
        <ShoppingBag className="h-5 w-5" />
        {itemCount > 0 && (
          <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
            {itemCount}
          </span>
        )}
        <span className="sr-only">View Cart</span>
      </Button>
    </Link>
  );
}
