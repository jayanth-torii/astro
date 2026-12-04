'use client';

import * as React from 'react';
import { Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import {
  ArrowLeft,
  CheckCircle2,
  ChevronRight,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import Image from 'next/image';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { createOrderAction, verifyPaymentAction } from '@/actions/wallet';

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

function WalletContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const amountParam = searchParams.get('amount');
  const [amount, setAmount] = React.useState(
    amountParam ? Number(amountParam) : 100
  );
  const [isOfferVisible, setIsOfferVisible] = React.useState(true);
  const [loading, setLoading] = React.useState(false);
  const { toast } = useToast();

  const gst = amount * 0.18;
  const payableAmount = amount + gst;

  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    // Ensure value is non-negative and handle empty input
    const newAmount = value ? Math.max(0, Number(value)) : 0;
    setAmount(newAmount);
  };

  const handlePayment = async () => {
    if (amount <= 0) return;
    
    setLoading(true);
    const res = await loadRazorpay();
    if (!res) {
      toast({ title: 'Error', description: 'Razorpay SDK failed to load. Are you online?', variant: 'destructive' });
      setLoading(false);
      return;
    }

    try {
      // Create Order
      const orderData = await createOrderAction(amount, isOfferVisible);

      if (!orderData.success) {
        toast({ title: 'Error', description: orderData.message || 'Failed to create order', variant: 'destructive' });
        setLoading(false);
        return;
      }

      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
        amount: orderData.order.amount,
        currency: orderData.order.currency,
        name: 'Jyothishya Loka',
        description: 'Wallet Recharge',
        order_id: orderData.order.id,
        handler: async function (response: any) {
          try {
            const verifyData = await verifyPaymentAction({
              ...response,
              baseAmount: amount,
              isOfferApplied: isOfferVisible
            });
            
            if (verifyData.success) {
              toast({ title: 'Success', description: 'Wallet recharged successfully!' });
              router.push('/profile');
            } else {
              toast({ title: 'Error', description: verifyData.message || 'Payment verification failed', variant: 'destructive' });
            }
          } catch (err) {
            toast({ title: 'Error', description: 'Verification failed', variant: 'destructive' });
          }
        },
        theme: {
          color: '#f97316'
        }
      };

      const paymentObject = new (window as any).Razorpay(options);
      paymentObject.open();

    } catch (err) {
      console.error(err);
      toast({ title: 'Error', description: 'Something went wrong', variant: 'destructive' });
    }
    setLoading(false);
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-background">
      <div className="container mx-auto max-w-5xl px-4 pb-6 pt-4 md:px-6 md:pb-20 md:pt-8">
        {/* Recharge hero */}
        <section className="night relative isolate overflow-hidden rounded-[28px] p-5 md:p-10">
          <div className="aurora aurora-night" />
          <div className="stars" />
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => router.back()}
              className="-ml-2 h-11 w-11 shrink-0 text-white hover:bg-white/10 hover:text-white"
              aria-label="Back"
            >
              <ArrowLeft />
            </Button>
            <p className="eyebrow !text-primary">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" /> Wallet recharge
            </p>
          </div>
          <div className="mt-3 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="min-w-0">
              <h1 className="font-headline text-[1.85rem] font-extrabold leading-tight tracking-tight md:text-4xl">
                Payment Information
              </h1>
              <p className="mt-1 text-base text-white/70">Recharge your wallet securely.</p>
            </div>
            <div className="md:text-right">
              <p className="text-sm font-medium uppercase tracking-wider text-white/60">Payable Amount</p>
              <p className="break-all font-headline text-4xl font-extrabold leading-tight text-gold md:text-5xl">
                ₹{payableAmount.toFixed(2)}
              </p>
            </div>
          </div>
        </section>

        <div className="mt-5 grid grid-cols-1 gap-5 md:mt-8 lg:grid-cols-3 lg:gap-8">
          <div className="space-y-5 lg:col-span-2">
            <section className="m3-card p-4 md:p-6">
              <h2 className="font-headline text-lg font-bold">Pay with UPI apps</h2>
              <div className="mt-4 grid grid-cols-3 gap-3">
                {[
                   {
                    name: 'PhonePe',
                    logo: '/G2.png',
                    hint: 'PhonePe logo',
                  },
                  {
                    name: 'GPay',
                    logo: '/g.jfif',
                    hint: 'GPay logo',
                  },
                  {
                    name: 'Paytm',
                    logo: '/g3.jfif',
                    hint: 'Paytm logo',
                  },
                ].map((item) => (
                  <button
                    key={item.name}
                    className="state-layer press flex min-h-11 flex-col items-center gap-2 rounded-2xl border p-3 text-center transition-colors hover:border-primary"
                  >
                    <Image
                      src={item.logo}
                      alt={item.name}
                      width={56}
                      height={56}
                      className="h-12 w-12 rounded-xl object-contain md:h-14 md:w-14"
                      data-ai-hint={item.hint}
                    />
                    <span className="text-sm font-semibold">
                      {item.name}
                    </span>
                  </button>
                ))}
              </div>
              <button className="state-layer mt-3 flex min-h-11 w-full items-center justify-between rounded-xl px-3 text-sm font-medium">
                <span>Pay with other UPI apps</span>
                <ChevronRight className="h-4 w-4" />
              </button>
            </section>

            <section className="m3-card p-4 md:p-6">
              <h2 className="font-headline text-lg font-bold">Other Payment Methods</h2>
              <RadioGroup defaultValue="upi" className="mt-4 space-y-3">
                <Label
                  htmlFor="upi"
                  className="flex min-h-14 cursor-pointer items-center justify-between rounded-2xl border p-4 transition-all has-[:checked]:border-primary has-[:checked]:bg-[hsl(var(--gold-soft))]/60"
                >
                  <div className="flex items-center gap-3">
                    <Image
                      src="https://placehold.co/40x40/EFEFEF/777777/png?text=UPI"
                      width={24}
                      height={24}
                      alt="UPI"
                      data-ai-hint="UPI logo"
                    />
                    <span className="text-base font-semibold">UPI</span>
                  </div>
                  <RadioGroupItem value="upi" id="upi" />
                </Label>
                <Label
                  htmlFor="card"
                  className="flex min-h-14 cursor-pointer items-center justify-between rounded-2xl border p-4 transition-all has-[:checked]:border-primary has-[:checked]:bg-[hsl(var(--gold-soft))]/60"
                >
                  <div className="flex items-center gap-3">
                    <Image
                      src="https://placehold.co/40x40/EFEFEF/777777/png?text=Card"
                      width={24}
                      height={24}
                      alt="Card"
                      data-ai-hint="credit card"
                    />
                    <span className="text-base font-semibold">Credit/Debit Card</span>
                  </div>
                  <RadioGroupItem value="card" id="card" />
                </Label>
              </RadioGroup>
            </section>
          </div>

          <div className="space-y-5 lg:col-span-1">
            <section className="m3-card space-y-4 p-4 md:p-6">
              <h2 className="font-headline text-lg font-bold">Recharge Details</h2>
              <div className="space-y-2">
                <Label htmlFor="amount" className="text-sm font-semibold">Recharge Amount</Label>
                <Input
                  id="amount"
                  type="number"
                  value={amount || ''}
                  onChange={handleAmountChange}
                  placeholder="Enter amount"
                  className="text-base"
                />
              </div>
              <div className="space-y-1.5 pt-1">
                <div className="flex justify-between text-sm">
                  <span>Amount</span>
                  <span className="font-medium">₹{amount.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm text-muted-foreground">
                  <span>GST (18%)</span>
                  <span>₹{gst.toFixed(2)}</span>
                </div>
              </div>
              <div className="flex items-baseline justify-between gap-3 border-t pt-4">
                <span className="font-semibold">Payable Amount</span>
                <span className="font-headline text-xl font-extrabold text-[hsl(var(--gold-ink))]">₹{payableAmount.toFixed(2)}</span>
              </div>
            </section>

            {isOfferVisible && (
              <div className="rounded-2xl border border-dashed border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-700">
                <div className="flex items-start justify-between gap-2 font-semibold">
                  <span className="pt-2.5">100% extra on recharge of ₹{amount}</span>
                  <button
                    onClick={() => setIsOfferVisible(false)}
                    className="state-layer -mr-2 -mt-1 grid h-11 w-11 shrink-0 place-items-center rounded-full text-muted-foreground hover:text-foreground"
                    aria-label="Dismiss offer"
                  >
                    <X className="h-4 w-4"/>
                  </button>
                </div>
                <div className="mt-1 flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 shrink-0" />
                  <p>
                    ₹{amount} Cashback in your Jyothishya Loka wallet with this recharge
                  </p>
                </div>
              </div>
            )}

            <div className="hidden lg:block">
              <Button size="lg" onClick={handlePayment} disabled={loading} className="w-full font-bold">
                  {loading ? 'PROCESSING...' : 'PROCEED TO PAY'}
              </Button>
            </div>

            <div className="flex items-center justify-center gap-2 text-center text-xs text-muted-foreground">
              <ShieldCheck className="h-4 w-4 text-emerald-700" />
              <span>Secured by Trusted Indian Banks</span>
            </div>
          </div>
        </div>
      </div>

      <div className="glass sticky bottom-[calc(var(--m-nav-h)+env(safe-area-inset-bottom))] left-0 right-0 z-20 border-t p-4 md:bottom-0 lg:hidden">
          <Button size="lg" onClick={handlePayment} disabled={loading} className="w-full font-bold">
            {loading ? 'PROCESSING...' : `PROCEED TO PAY - ₹${payableAmount.toFixed(2)}`}
          </Button>
      </div>
    </div>
  );
}

export default function WalletPage() {
  return (
    <Suspense fallback={<div className="flex h-screen items-center justify-center text-muted-foreground">Loading...</div>}>
      <WalletContent />
    </Suspense>
  );
}
