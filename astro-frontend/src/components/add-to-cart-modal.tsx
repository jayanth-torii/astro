'use client';

import type { Product } from '@/lib/types';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogClose,
} from '@/components/ui/dialog';
import { CheckCircle, Gift, ArrowRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

interface AddToCartModalProps {
  isOpen: boolean;
  onClose: () => void;
  product: Product | null;
}

export function AddToCartModal({ isOpen, onClose, product }: AddToCartModalProps) {
  const router = useRouter();
  
  if (!product) return null;

  const handleViewCart = () => {
    onClose();
    router.push('/cart');
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-3 font-headline text-xl font-extrabold">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300">
              <CheckCircle className="h-6 w-6" />
            </span>
            <span>Successfully Added to Cart</span>
          </DialogTitle>
        </DialogHeader>
        <div className="py-2">
          <div className="m3-card flex items-center gap-4 p-3">
            <Image
              src={product.images[0]}
              alt={product.name}
              width={80}
              height={80}
              className="h-20 w-20 shrink-0 rounded-xl object-cover"
              data-ai-hint="product photo"
            />
            <div className="min-w-0">
              <p className="line-clamp-2 font-semibold leading-snug">{product.name}</p>
              <p className="mt-1 text-sm text-muted-foreground">
                1 x <span className="font-bold text-[hsl(var(--gold-ink))]">₹{product.price}</span>
              </p>
            </div>
          </div>
          <div className="mt-4 flex items-center gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-700 dark:border-emerald-800 dark:bg-emerald-900/20 dark:text-emerald-300">
            <Gift className="h-5 w-5 shrink-0" />
            <p>Congratulations! You get a FREE surprise gift with this order.</p>
          </div>
          <div className="mt-3 text-center text-xs text-muted-foreground">
            ✓ 7 Day Return/Exchange Policy
          </div>
        </div>
        <DialogFooter className="grid grid-cols-1 gap-2 sm:grid-cols-2 sm:space-x-0">
          <DialogClose asChild>
            <Button variant="outline">Continue Shopping</Button>
          </DialogClose>
          <Button onClick={handleViewCart}>
            View Cart <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
