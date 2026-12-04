'use client';

import type { Astrologer } from '@/lib/types';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
} from '@/components/ui/dialog';
import { X, Lightbulb } from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/lib/utils';
import { useRouter } from 'next/navigation';

interface RechargeModalProps {
  isOpen: boolean;
  onClose: () => void;
  astrologer: Astrologer;
}

const rechargeOptions = [
  { amount: 50, extra: '100% Extra' },
  { amount: 100, extra: '100% Extra' },
  { amount: 200, extra: '50% Extra' },
  { amount: 500, extra: '50% Extra' },
  { amount: 1000, extra: '5% Extra' },
  { amount: 2000, extra: '10% Extra' },
  { amount: 3000, extra: '10% Extra' },
  { amount: 4000, extra: '12% Extra' },
];

export function RechargeModal({ isOpen, onClose, astrologer }: RechargeModalProps) {
  const [selectedAmount, setSelectedAmount] = useState(50);
  const router = useRouter();

  const minimumBalance = (5 * astrologer.price).toFixed(2);
  
  const handleProceedToPay = () => {
    onClose();
    router.push(`/wallet?amount=${selectedAmount}`);
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="overflow-hidden p-0 sm:max-w-md">
        <div className="space-y-4 p-5 md:p-6">
            <div className="flex items-start justify-between">
                <p className="rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 pr-4 text-sm font-semibold leading-snug text-amber-800">
                    Minimum balance of 5 minutes (₹ {minimumBalance}) is required to continue chat with {astrologer.name}.
                </p>
                <button onClick={onClose} className="-mr-2 -mt-2 rounded-full p-1 hover:bg-muted">
                    <span className="sr-only">Close</span>
                </button>
            </div>

            <h3 className="font-headline text-xl font-extrabold tracking-tight">
                Recharge <span className="text-gold">Now</span>
            </h3>
            <div className="flex items-center gap-2 rounded-xl bg-[hsl(var(--gold-soft))]/60 p-3 text-sm text-[hsl(var(--gold-ink))]">
                <Lightbulb className="h-4 w-4 shrink-0" aria-hidden="true"/>
                <p>Tip: 90% of users recharge for 10 mins or more.</p>
            </div>

            <div className="grid grid-cols-2 gap-x-3 gap-y-4 pt-1 sm:grid-cols-4" role="group" aria-label="Recharge amount">
                {rechargeOptions.map((option) => (
                    <div key={option.amount} className="relative">
                        <button
                            type="button"
                            aria-pressed={selectedAmount === option.amount}
                            onClick={() => setSelectedAmount(option.amount)}
                            className={cn(
                                "press flex h-11 w-full items-center justify-center rounded-full border text-base font-semibold transition-colors",
                                selectedAmount === option.amount
                                    ? 'border-primary bg-primary text-primary-foreground'
                                    : 'border-border bg-card text-card-foreground hover:border-primary/60 hover:bg-[hsl(var(--gold-soft))]/50'
                            )}
                        >
                           ₹{option.amount}
                        </button>
                         <div className="pointer-events-none absolute -top-2.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[hsl(var(--night))] px-2 py-0.5 text-xs font-semibold leading-none text-white">
                            {option.extra}
                        </div>
                    </div>
                ))}
            </div>
             <Button size="lg" onClick={handleProceedToPay} className="w-full font-bold">
                Proceed to Pay
            </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
