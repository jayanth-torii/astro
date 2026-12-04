'use client';

import { useActionState, useEffect } from 'react';
import { useFormStatus } from 'react-dom';
import { ageCalculatorAction, type FormState } from '@/app/tools/age-calculator/actions';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Calculator, Cake, Sparkles } from 'lucide-react';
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
          <Calculator className="mr-2 h-4 w-4" /> Calculate Age
        </>
      )}
    </Button>
  );
}

const initialState: FormState = {
  message: '',
};

export function AgeCalculatorForm() {
  const [state, formAction] = useActionState(ageCalculatorAction, initialState);
  const { toast } = useToast();

  useEffect(() => {
    if (state.message && !state.age) {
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
      {state.age && (
        <ReportDisplay title="Age Calculation Report" fileName="age-report">
          <div className="rounded-2xl border bg-[hsl(var(--gold-soft))]/40 p-5 md:p-6">
            <p className="eyebrow">
              <Sparkles className="h-3.5 w-3.5" /> Your age is
            </p>
            <p className="mt-2 font-headline text-5xl font-extrabold leading-none text-gold">
              {state.age.years}
              <span className="ml-2 font-body text-lg font-semibold text-muted-foreground">Years</span>
            </p>
            <div className="mt-5 grid grid-cols-2 gap-3">
              <div className="rounded-xl border bg-card p-3">
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Months</p>
                <p className="mt-1 font-headline text-2xl font-bold">{state.age.months}</p>
              </div>
              <div className="rounded-xl border bg-card p-3">
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Days</p>
                <p className="mt-1 font-headline text-2xl font-bold">{state.age.days}</p>
              </div>
            </div>
            {state.nextBirthday && (
              <div className="mt-4 flex items-center gap-3 border-t pt-4">
                <span className="icon-tile h-11 w-11 shrink-0"><Cake className="h-5 w-5" /></span>
                <div className="min-w-0">
                  <p className="text-sm font-semibold">Your Next Birthday</p>
                  <p className="text-sm text-muted-foreground">{state.nextBirthday.daysUntil} days to go!</p>
                </div>
              </div>
            )}
          </div>
        </ReportDisplay>
      )}
    </div>
  );
}
