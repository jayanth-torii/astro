import { Button } from '@/components/ui/button';
import { CheckCircle2, ShoppingBag } from 'lucide-react';
import Link from 'next/link';

export default function OrderConfirmationPage() {
    return (
        <div className="container mx-auto flex justify-center px-4 py-8 md:px-6 md:py-16">
            <div className="night relative isolate w-full max-w-xl overflow-hidden rounded-[28px] p-6 text-center md:p-10">
                <div className="aurora aurora-night" />
                <div className="stars" />
                <span className="glow mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[hsl(var(--gold-soft))] text-[hsl(var(--gold-ink))]">
                    <CheckCircle2 className="h-11 w-11" aria-hidden="true" />
                </span>
                <h1 className="mt-6 font-headline text-[1.85rem] font-extrabold leading-tight tracking-tight md:text-4xl">
                    Thank You For Your <span className="text-gold">Order!</span>
                </h1>
                <p className="mx-auto mt-4 max-w-md text-base leading-relaxed opacity-80">
                    Your payment was successful and your order is being prepared.
                    You will receive a confirmation email shortly.
                </p>
                <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                    <Link href="/astro-shop" className="block">
                        <Button size="lg" className="w-full sm:w-auto">
                           <ShoppingBag className="mr-2 h-5 w-5" /> Continue Shopping
                        </Button>
                    </Link>
                    <Link href="/" className="block">
                        <Button size="lg" variant="outline" className="w-full border-white/30 bg-transparent text-inherit hover:bg-white/10 hover:text-inherit sm:w-auto">
                            Go to Dashboard
                        </Button>
                    </Link>
                </div>
            </div>
        </div>
    );
}
