'use client';

import { useActionState, useEffect } from 'react';
import { useFormStatus } from 'react-dom';
import { sunSignAction, type FormState } from '@/app/tools/sun-sign-calculator/actions';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Sun, Sparkles, CalendarDays } from 'lucide-react';
import { ReportDisplay } from '@/components/tools/report-display';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" size="lg" disabled={pending} className="w-full">
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Calculating...
        </>
      ) : (
        <>
          <Sun className="mr-2 h-4 w-4" /> Find My Sun Sign
        </>
      )}
    </Button>
  );
}

const initialState: FormState = {
  message: '',
};

export function SunSignCalculatorForm() {
  const [state, formAction] = useActionState(sunSignAction, initialState);
  const { toast } = useToast();

  useEffect(() => {
    if (state.message && !state.zodiacInfo) {
      toast({
        title: 'Error',
        description: state.message,
        variant: 'destructive',
      });
    }
  }, [state, toast]);

  return (
    <div>
      <form action={formAction} className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="birthDate" className="text-sm font-semibold">Your Date of Birth</Label>
          <Input id="birthDate" name="birthDate" type="date" required max={new Date().toISOString().split("T")[0]}/>
        </div>
        <SubmitButton />
      </form>
      {state.zodiacInfo && (
        <ReportDisplay title="Sun Sign Report" fileName="sun-sign-report">
          <div className="m3-card flex flex-col items-center p-6 text-center md:p-8">
            <p className="eyebrow">
              <Sparkles className="h-3.5 w-3.5" /> Your Sun Sign Is
            </p>
            <span className="icon-tile mt-4 h-16 w-16 text-4xl leading-none" aria-hidden="true">
              {state.zodiacInfo.symbol}
            </span>
            <p className="mt-3 font-headline text-4xl font-extrabold text-gold md:text-5xl">{state.zodiacInfo.sign}</p>
            <p className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-[hsl(var(--gold-soft))] px-3 py-1 text-sm font-semibold text-[hsl(var(--gold-ink))]">
              <CalendarDays className="h-4 w-4" /> {state.zodiacInfo.dateRange}
            </p>
          </div>
        </ReportDisplay>
      )}
    </div>
  );
}
