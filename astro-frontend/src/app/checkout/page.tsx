'use client';

import { useState } from 'react';
import { useCart } from '@/hooks/use-cart';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { PageHero } from '@/components/celestial/page-hero';
import { CreditCard, ShieldCheck, ShoppingCart } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { PaymentStatus } from '@/components/payment-status';
import { useToast } from '@/hooks/use-toast';
import { createShopOrderAction, verifyShopPaymentAction } from '@/actions/shop';

const loadRazorpay = () => new Promise((resolve) => {
  if (typeof window !== 'undefined' && (window as any).Razorpay) {
    return resolve(true);
  }
  const script = document.createElement('script');
  script.src = 'https://checkout.razorpay.com/v1/checkout.js';
  script.onload = () => resolve(true);
  script.onerror = () => resolve(false);
  document.body.appendChild(script);
});

export default function CheckoutPage() {
  const { cart, totalAmount, itemCount, clearCart } = useCart();
  const router = useRouter();
  const [paymentState, setPaymentState] = useState<'idle' | 'success'>('idle');
  const [isProcessing, setIsProcessing] = useState(false);
  const { toast } = useToast();

  if (itemCount === 0 && paymentState !== 'success') {
    return (
      <div className="bg-background">
        <PageHero eyebrow="Astro Shop" title="Checkout" back="/cart" />
        <div className="container mx-auto px-4 pb-12 md:px-6 md:pb-20">
          <div className="mx-auto flex max-w-md flex-col items-center rounded-2xl border border-dashed p-8 text-center">
            <span className="icon-tile mb-4 h-14 w-14">
              <ShoppingCart className="h-7 w-7" aria-hidden="true" />
            </span>
            <h2 className="font-headline text-2xl font-extrabold">Your Cart is Empty</h2>
            <p className="mt-2 text-muted-foreground">
              Add items to your cart to proceed to checkout.
            </p>
            <Link href="/astro-shop" className="mt-6 inline-block">
              <Button>Start Shopping</Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const shippingCost: number = 0;
  const grandTotal = totalAmount + shippingCost;

  const handlePaymentSuccess = () => {
    setPaymentState('success');
    clearCart();
    setTimeout(() => {
        router.push('/order-confirmation');
    }, 1500);
  };

  const handlePayment = async () => {
    console.log('[handlePayment] Clicked! Grand Total:', grandTotal);
    if (grandTotal <= 0) {
        console.log('[handlePayment] Grand total is 0 or less, returning early');
        return;
    }
    
    setIsProcessing(true);
    console.log('[handlePayment] Loading Razorpay script...');
    const res = await loadRazorpay();
    if (!res) {
      console.error('[handlePayment] Razorpay SDK failed to load');
      toast({ title: 'Error', description: 'Razorpay SDK failed to load. Are you online?', variant: 'destructive' });
      setIsProcessing(false);
      return;
    }
    console.log('[handlePayment] Razorpay script loaded successfully');

    try {
      console.log('[handlePayment] Calling createShopOrderAction with grandTotal:', grandTotal);
      const orderData = await createShopOrderAction(grandTotal);
      console.log('[handlePayment] Response from createShopOrderAction:', orderData);

      if (!orderData.success) {
        toast({ title: 'Error', description: orderData.message || 'Failed to create order', variant: 'destructive' });
        setIsProcessing(false);
        return;
      }

      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
        amount: orderData.order.amount,
        currency: orderData.order.currency,
        name: 'Jyothishya Loka Shop',
        description: 'Purchase from Jyothishya Loka',
        order_id: orderData.order.id,
        handler: async function (response: any) {
          console.log('[handlePayment] Razorpay handler called with response:', response);
          try {
            const verifyData = await verifyShopPaymentAction(response);
            console.log('[handlePayment] Response from verifyShopPaymentAction:', verifyData);
            
            if (verifyData.success) {
              console.log('[handlePayment] Payment successful, calling handlePaymentSuccess');
              handlePaymentSuccess();
            } else {
              console.error('[handlePayment] Payment verification failed');
              toast({ title: 'Error', description: verifyData.message || 'Payment verification failed', variant: 'destructive' });
              setIsProcessing(false);
            }
          } catch (err) {
            console.error('[handlePayment] Error in verification handler:', err);
            toast({ title: 'Error', description: 'Verification failed', variant: 'destructive' });
            setIsProcessing(false);
          }
        },
        modal: {
          ondismiss: function() {
            console.log('[handlePayment] Razorpay modal dismissed');
            setIsProcessing(false);
          }
        },
        theme: {
          color: '#f97316'
        }
      };

      console.log('[handlePayment] Opening Razorpay instance with options:', options);
      const paymentObject = new (window as any).Razorpay(options);
      paymentObject.open();

    } catch (err) {
      console.error('[handlePayment] Caught exception:', err);
      toast({ title: 'Error', description: 'Something went wrong', variant: 'destructive' });
      setIsProcessing(false);
    }
  };

  if (paymentState === 'success') {
    return <PaymentStatus status={paymentState} onSuccess={handlePaymentSuccess} />;
  }

  const stepBadge = (n: number) => (
    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[hsl(var(--night))] text-sm font-extrabold text-primary">
      {n}
    </span>
  );

  return (
    <div className="bg-background">
      <PageHero eyebrow="Astro Shop" title="Secure" highlight="Checkout" back="/cart" align="left" />

      <div className="container mx-auto px-4 pb-12 md:px-6 md:pb-20">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_400px] lg:gap-8">
          <div className="min-w-0 space-y-6">
            {/* Shipping Address */}
            <section className="m3-card p-5 md:p-6">
              <div className="mb-5 flex items-center gap-3">
                {stepBadge(1)}
                <h2 className="font-headline text-xl font-extrabold">Shipping Address</h2>
              </div>
              <form className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-sm font-semibold">Full Name</Label>
                  <Input id="name" placeholder="Enter your full name" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="address" className="text-sm font-semibold">Address</Label>
                  <Input id="address" placeholder="123 Cosmic Lane" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="city" className="text-sm font-semibold">City</Label>
                  <Input id="city" placeholder="Starlight City" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="pincode" className="text-sm font-semibold">Pin Code</Label>
                  <Input id="pincode" placeholder="110001" />
                </div>
              </form>
            </section>

            {/* Payment Method */}
            <section className="m3-card p-5 md:p-6">
              <div className="mb-5 flex items-center gap-3">
                {stepBadge(2)}
                <h2 className="font-headline text-xl font-extrabold">Payment Method</h2>
              </div>
              <div className="flex items-center justify-between gap-3 rounded-2xl border-2 border-primary/60 bg-[hsl(var(--gold-soft))]/40 p-4">
                <div className="flex min-w-0 items-center gap-3">
                  <span className="icon-tile h-10 w-10 shrink-0">
                    <CreditCard className="h-5 w-5" />
                  </span>
                  <span className="font-semibold">Credit/Debit Card</span>
                </div>
                <span className="shrink-0 text-sm text-muted-foreground">Dummy Payment</span>
              </div>
              <div className="mt-4 flex items-center gap-2 text-sm text-muted-foreground">
                <ShieldCheck className="h-5 w-5 shrink-0 text-emerald-700 dark:text-emerald-300" />
                <span>Your payment information is safe with our secure gateway.</span>
              </div>
            </section>
          </div>

          {/* Order Summary */}
          <div className="min-w-0">
            <section className="m3-card p-5 md:p-6 lg:sticky lg:top-24">
              <div className="mb-5 flex items-center gap-3">
                {stepBadge(3)}
                <h2 className="font-headline text-xl font-extrabold">Order Summary</h2>
              </div>
              <div className="space-y-3 divide-y">
                {cart.map((item) => (
                  <div key={item.id} className="flex items-center gap-3 pt-3 first:pt-0">
                    <Image
                      src={item.images[0]}
                      alt={item.name}
                      width={64}
                      height={64}
                      className="h-14 w-14 shrink-0 rounded-xl object-cover"
                      data-ai-hint="product photo"
                    />
                    <div className="min-w-0 flex-grow">
                      <p className="line-clamp-2 text-sm font-semibold leading-snug">{item.name}</p>
                      <p className="text-xs text-muted-foreground">
                        Qty: {item.quantity}
                      </p>
                    </div>
                    <p className="shrink-0 text-sm font-bold">₹{item.price * item.quantity}</p>
                  </div>
                ))}
              </div>
              <div className="mt-4 space-y-2 border-t pt-4">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="font-semibold">₹{totalAmount.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Shipping</span>
                  <span className="font-semibold">{shippingCost === 0 ? 'FREE' : `₹${shippingCost.toFixed(2)}`}</span>
                </div>
                <div className="mt-2 flex items-baseline justify-between border-t pt-3">
                  <span className="font-bold">Total</span>
                  <span className="font-headline text-2xl font-extrabold text-gold">₹{grandTotal.toFixed(2)}</span>
                </div>
              </div>
              <Button onClick={handlePayment} disabled={isProcessing} size="lg" className="glow mt-6 w-full">
                {isProcessing ? 'Processing...' : `Pay ₹${grandTotal.toFixed(2)}`}
              </Button>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
