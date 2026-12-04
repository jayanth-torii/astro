'use client';

import { useCart } from '@/hooks/use-cart';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { PageHero } from '@/components/celestial/page-hero';
import { Trash2, Plus, Minus, ArrowRight, ShoppingCart } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function CartPage() {
  const { cart, updateQuantity, removeFromCart, totalAmount, itemCount } = useCart();
  const router = useRouter();

  if (itemCount === 0) {
    return (
      <div className="bg-background">
        <PageHero eyebrow="Astro Shop" title="Shopping" highlight="Cart" />
        <div className="container mx-auto px-4 pb-12 md:px-6 md:pb-20">
          <div className="mx-auto flex max-w-md flex-col items-center rounded-2xl border border-dashed p-8 text-center">
            <span className="icon-tile mb-4 h-14 w-14">
              <ShoppingCart className="h-7 w-7" aria-hidden="true" />
            </span>
            <h2 className="font-headline text-2xl font-extrabold">Your Cart is Empty</h2>
            <p className="mt-2 text-muted-foreground">
              Looks like you haven't added anything to your cart yet.
            </p>
            <Button className="mt-6" onClick={() => router.push('/astro-shop')}>
              Start Shopping
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-background">
      <PageHero eyebrow="Astro Shop" title="Shopping" highlight="Cart" align="left" />
      <div className="container mx-auto px-4 pb-32 md:px-6 md:pb-20">
        <div className="grid gap-6 lg:grid-cols-3 lg:gap-8">
          <div className="space-y-3 lg:col-span-2">
            {cart.map((item) => (
              <div key={item.id} className="m3-card flex gap-3 p-3 md:gap-4 md:p-4">
                <Image
                  src={item.images[0]}
                  alt={item.name}
                  width={100}
                  height={100}
                  className="h-20 w-20 shrink-0 rounded-xl object-cover md:h-24 md:w-24"
                  data-ai-hint="product photo"
                />
                <div className="flex min-w-0 flex-grow flex-col">
                  <div className="flex items-start gap-2">
                    <Link href={`/astro-shop/${item.id}`} className="min-w-0 flex-1">
                      <p className="line-clamp-2 break-words font-semibold leading-snug hover:text-[hsl(var(--gold-ink))]">{item.name}</p>
                    </Link>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="-mr-1 -mt-1 h-11 w-11 shrink-0 text-muted-foreground hover:text-destructive"
                      onClick={() => removeFromCart(item.id)}
                      aria-label={`Remove ${item.name}`}
                    >
                      <Trash2 className="h-5 w-5" />
                    </Button>
                  </div>
                  <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-2">
                    <p className="font-headline text-lg font-extrabold text-[hsl(var(--gold-ink))]">₹{item.price}</p>
                    <div className="flex items-center gap-1 rounded-full bg-muted p-0.5">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-11 w-11 rounded-full"
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        aria-label="Decrease quantity"
                      >
                        <Minus className="h-4 w-4" />
                      </Button>
                      <Input
                        type="number"
                        value={item.quantity}
                        onChange={(e) => updateQuantity(item.id, parseInt(e.target.value) || 0)}
                        className="h-9 w-12 border-0 bg-transparent px-0 text-center font-bold shadow-none focus-visible:ring-1"
                        aria-label="Quantity"
                      />
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-11 w-11 rounded-full"
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        aria-label="Increase quantity"
                      >
                        <Plus className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div>
            <div className="m3-card p-5 md:p-6 lg:sticky lg:top-24">
              <h2 className="font-headline text-xl font-extrabold">Order Summary</h2>
              <div className="mt-4 space-y-3 text-sm md:text-base">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Subtotal ({itemCount} items)</span>
                  <span className="font-semibold">₹{totalAmount.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Shipping</span>
                  <span className="font-semibold text-emerald-700 dark:text-emerald-300">FREE</span>
                </div>
                <div className="flex items-baseline justify-between border-t pt-4">
                  <span className="font-bold">Total</span>
                  <span className="font-headline text-2xl font-extrabold text-gold">₹{totalAmount.toFixed(2)}</span>
                </div>
              </div>
              <Link href="/checkout" className="mt-6 hidden w-full md:block">
                <Button className="glow w-full" size="lg">
                  Proceed to Checkout <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Phone: sticky checkout bar above the bottom nav */}
      <div className="glass fixed inset-x-0 bottom-[calc(var(--m-nav-h)+env(safe-area-inset-bottom))] z-40 flex items-center gap-3 rounded-none border-x-0 border-b-0 px-4 py-3 md:hidden">
        <div className="min-w-0 flex-1">
          <p className="text-xs text-muted-foreground">Total ({itemCount} items)</p>
          <p className="font-headline text-xl font-extrabold text-[hsl(var(--gold-ink))]">₹{totalAmount.toFixed(2)}</p>
        </div>
        <Link href="/checkout" className="shrink-0">
          <Button size="lg">
            Checkout <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </Link>
      </div>
    </div>
  );
}
