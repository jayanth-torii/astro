'use client';

import { useActionState, useEffect } from 'react';
import { useFormStatus } from 'react-dom';
import { luckyVehicleNumberAction, type FormState } from '@/app/tools/lucky-vehicle-number/actions';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Calculator, CheckCircle, XCircle, Sparkles, Car, User } from 'lucide-react';
import { ReportDisplay } from '@/components/tools/report-display';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" size="lg" disabled={pending} className="w-full">
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Checking...
        </>
      ) : (
        <>
          <Calculator className="mr-2 h-4 w-4" /> Check Luck
        </>
      )}
    </Button>
  );
}

const initialState: FormState = {
  message: '',
};

export function LuckyVehicleNumberForm() {
  const [state, formAction] = useActionState(luckyVehicleNumberAction, initialState);
  const { toast } = useToast();

  useEffect(() => {
    if (state.message && state.isLucky === undefined) {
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
        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="birthDate" className="text-sm font-semibold">Your Date of Birth</Label>
            <Input id="birthDate" name="birthDate" type="date" required max={new Date().toISOString().split("T")[0]}/>
          </div>
          <div className="space-y-2">
            <Label htmlFor="vehicleNumber" className="text-sm font-semibold">Vehicle Number</Label>
            <Input id="vehicleNumber" name="vehicleNumber" type="text" placeholder="e.g. DL 1C AB 1234" required />
          </div>
        </div>
        <SubmitButton />
      </form>
      {state.isLucky !== undefined && (
        <ReportDisplay title="Lucky Vehicle Number Report" fileName="lucky-vehicle-number-report">
          <div className="m3-card space-y-5 p-5 md:p-6">
            <p className="eyebrow">
              <Sparkles className="h-3.5 w-3.5" /> Your Result
            </p>

            <div className="grid grid-cols-2 gap-3 md:gap-4">
              <div className="rounded-2xl bg-[hsl(var(--gold-soft))]/40 p-4 text-center">
                <p className="inline-flex items-center gap-1.5 text-sm font-semibold text-muted-foreground">
                  <User className="h-4 w-4" /> Your Psychic Number
                </p>
                <p className="mt-1 font-headline text-4xl font-extrabold text-gold">{state.psychicNumber}</p>
              </div>
              <div className="rounded-2xl bg-[hsl(var(--gold-soft))]/40 p-4 text-center">
                <p className="inline-flex items-center gap-1.5 text-sm font-semibold text-muted-foreground">
                  <Car className="h-4 w-4" /> Vehicle&apos;s Number
                </p>
                <p className="mt-1 font-headline text-4xl font-extrabold text-gold">{state.vehicleSingleDigit}</p>
              </div>
            </div>

            <div
              className={`flex items-center gap-3 rounded-2xl border p-4 ${
                state.isLucky
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-300'
                  : 'border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-900 dark:bg-amber-950/40 dark:text-amber-300'
              }`}
            >
              {state.isLucky ? <CheckCircle className="h-6 w-6 shrink-0" /> : <XCircle className="h-6 w-6 shrink-0" />}
              <span className="text-base font-bold md:text-lg">
                {state.isLucky ? 'This is a lucky number for you!' : 'This number may not be ideal.'}
              </span>
            </div>

            <div>
              <p className="eyebrow mb-1">Your lucky numbers</p>
              <p className="text-sm text-muted-foreground">Based on your Psychic Number, your lucky numbers are:</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {state.luckyNumbers?.map((n) => (
                  <span
                    key={n}
                    className="inline-grid h-11 min-w-11 place-items-center rounded-full bg-[hsl(var(--gold-soft))] px-3 font-headline text-lg font-extrabold text-[hsl(var(--gold-ink))]"
                  >
                    {n}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </ReportDisplay>
      )}
    </div>
  );
}
