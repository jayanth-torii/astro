'use client';

import { useState } from 'react';
import { useCart } from '@/hooks/use-cart';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft, CreditCard, ShieldCheck } from 'lucide-react';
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
      <div className="container mx-auto py-12 px-4 text-center">
        <h1 className="text-3xl font-bold mb-4">Your Cart is Empty</h1>
        <p className="text-muted-foreground mb-6">
          Add items to your cart to proceed to checkout.
        </p>
        <Link href="/astro-shop">
          <Button>Start Shopping</Button>
        </Link>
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
        name: 'AstroSights Shop',
        description: 'Purchase from AstroSights',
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

  return (
    <div className="container mx-auto py-8 px-4 md:px-6">
      <div className="flex items-center mb-6">
        <Link href="/cart">
          <Button variant="ghost" size="icon" className="mr-2">
            <ArrowLeft />
          </Button>
        </Link>
        <h1 className="text-3xl font-bold font-headline">Checkout</h1>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-2">
          {/* Shipping Address */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Shipping Address</CardTitle>
            </CardHeader>
            <CardContent>
              <form className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  <Input id="name" placeholder="Enter your full name" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="address">Address</Label>
                  <Input id="address" placeholder="123 Cosmic Lane" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="city">City</Label>
                  <Input id="city" placeholder="Starlight City" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="pincode">Pin Code</Label>
                  <Input id="pincode" placeholder="110001" />
                </div>
              </form>
            </CardContent>
          </Card>

          {/* Payment Method */}
          <Card>
            <CardHeader>
              <CardTitle>Payment Method</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="p-4 border rounded-lg flex items-center justify-between bg-secondary/30">
                    <div className="flex items-center gap-3">
                         <CreditCard className="h-6 w-6 text-primary"/>
                         <span className="font-semibold">Credit/Debit Card</span>
                    </div>
                    <span className="text-sm text-muted-foreground">Dummy Payment</span>
                </div>
                <div className="mt-4 text-sm text-muted-foreground flex items-center gap-2">
                    <ShieldCheck className="h-5 w-5 text-green-600"/>
                    <span>Your payment information is safe with our secure gateway.</span>
                </div>
            </CardContent>
          </Card>
        </div>

        {/* Order Summary */}
        <div>
          <Card>
            <CardHeader>
              <CardTitle>Order Summary</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3 divide-y">
                {cart.map((item) => (
                  <div key={item.id} className="flex items-center gap-4 pt-3 first:pt-0">
                    <Image
                      src={item.images[0]}
                      alt={item.name}
                      width={64}
                      height={64}
                      className="rounded-lg border"
                      data-ai-hint="product photo"
                    />
                    <div className="flex-grow">
                      <p className="font-semibold text-sm">{item.name}</p>
                      <p className="text-xs text-muted-foreground">
                        Qty: {item.quantity}
                      </p>
                    </div>
                    <p className="font-semibold text-sm">₹{item.price * item.quantity}</p>
                  </div>
                ))}
              </div>
              <div className="border-t mt-4 pt-4 space-y-2">
                 <div className="flex justify-between text-sm">
                    <span>Subtotal</span>
                    <span>₹{totalAmount.toFixed(2)}</span>
                </div>
                 <div className="flex justify-between text-sm">
                    <span>Shipping</span>
                    <span>{shippingCost === 0 ? 'FREE' : `₹${shippingCost.toFixed(2)}`}</span>
                </div>
                 <div className="flex justify-between font-bold text-lg border-t pt-2 mt-2">
                    <span>Total</span>
                    <span>₹{grandTotal.toFixed(2)}</span>
                </div>
              </div>
              <Button onClick={handlePayment} disabled={isProcessing} size="lg" className="w-full mt-6">
                {isProcessing ? 'Processing...' : `Pay ₹${grandTotal.toFixed(2)}`}
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
