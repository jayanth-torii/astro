'use client';

import { useEffect } from 'react';
import { Loader2, CheckCircle2 } from 'lucide-react';
import { cn } from '@/lib/utils';

interface PaymentStatusProps {
  status: 'processing' | 'success';
  onSuccess: () => void;
}

export function PaymentStatus({ status, onSuccess }: PaymentStatusProps) {
  useEffect(() => {
    if (status === 'processing') {
      const timer = setTimeout(() => {
        onSuccess();
      }, 2500); // Simulate processing time
      return () => clearTimeout(timer);
    }
  }, [status, onSuccess]);

  return (
    <div className="container mx-auto flex min-h-[calc(100vh-10rem)] items-center justify-center px-4 py-8">
      <div
        className={cn(
          'night relative isolate flex w-full max-w-md flex-col items-center overflow-hidden rounded-[28px] px-6 py-12 text-center'
        )}
        role="status"
        aria-live="polite"
      >
        <div className="aurora aurora-night" />
        <div className="stars" />
        {status === 'processing' && (
          <div className="flex flex-col items-center gap-5 animate-fadeIn">
            <Loader2 className="h-20 w-20 animate-spin text-primary" />
            <p className="font-headline text-xl font-extrabold">
              Processing Payment...
            </p>
          </div>
        )}
        {status === 'success' && (
          <div className="flex flex-col items-center gap-5 animate-scaleIn">
            <span className="glow flex h-24 w-24 items-center justify-center rounded-full bg-[hsl(var(--gold-soft))] text-[hsl(var(--gold-ink))]">
              <CheckCircle2 className="h-14 w-14" />
            </span>
            <p className="font-headline text-2xl font-extrabold">
              Payment <span className="text-gold">Successful!</span>
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
