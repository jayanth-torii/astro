'use client';

import { useActionState, useEffect, useRef } from 'react';
import { useFormStatus } from 'react-dom';
import { mangalDoshaAction, type FormState } from '@/app/tools/mangal-dosha-calculator/actions';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Swords, ShieldCheck, ShieldAlert, ListOrdered, Sparkles, CheckCircle2 } from 'lucide-react';
import { ReportDisplay } from '@/components/tools/report-display';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" size="lg" disabled={pending} className="w-full">
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Analyzing...
        </>
      ) : (
        <>
          <Swords className="mr-2 h-4 w-4" /> Check for Mangal Dosha
        </>
      )}
    </Button>
  );
}

const initialState: FormState = {
  message: '',
};

export function MangalDoshaCalculatorForm() {
  const [state, formAction] = useActionState(mangalDoshaAction, initialState);
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.message && !state.result) {
      toast({
        title: 'Error',
        description: state.message,
        variant: 'destructive',
      });
    }
  }, [state, toast]);

  return (
    <div>
      <form ref={formRef} action={formAction} className="space-y-4">
        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="birthDate" className="text-sm font-semibold">Birth Date</Label>
            <Input id="birthDate" name="birthDate" type="date" required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="birthTime" className="text-sm font-semibold">Birth Time</Label>
            <Input id="birthTime" name="birthTime" type="time" required />
          </div>
        </div>
        <div className="space-y-2">
          <Label htmlFor="birthLocation" className="text-sm font-semibold">Birth Location</Label>
          <Input
            id="birthLocation"
            name="birthLocation"
            type="text"
            placeholder="e.g., New Delhi, India"
            required
          />
        </div>
        <SubmitButton />
      </form>
      {state.result && (
        <ReportDisplay title="Mangal Dosha Report" fileName="mangal-dosha-report">
          <div className="m3-card space-y-5 p-5 md:p-6">
            <p className="eyebrow">
              <Sparkles className="h-3.5 w-3.5" /> Your Mangal Dosha Report
            </p>

            <div
              className={`flex items-center gap-3 rounded-2xl border p-4 ${
                state.result.hasDosha
                  ? 'border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-900 dark:bg-amber-950/40 dark:text-amber-300'
                  : 'border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-300'
              }`}
            >
              {state.result.hasDosha ? <ShieldAlert className="h-7 w-7 shrink-0" /> : <ShieldCheck className="h-7 w-7 shrink-0" />}
              <span className="font-headline text-lg font-extrabold md:text-xl">
                {state.result.hasDosha ? 'Mangal Dosha is Present' : 'No Mangal Dosha Found'}
              </span>
            </div>

            <div className="rounded-2xl bg-[hsl(var(--gold-soft))]/40 p-4 md:p-5">
              <p className="eyebrow mb-2">Analysis</p>
              <p className="whitespace-pre-wrap text-sm leading-relaxed text-foreground/85 md:text-base">{state.result.description}</p>
            </div>

            {state.result.hasDosha && state.result.remedies.length > 0 && (
              <div>
                <p className="eyebrow mb-3">
                  <ListOrdered className="h-3.5 w-3.5" /> Suggested Remedies
                </p>
                <ul className="space-y-2.5">
                  {state.result.remedies.map((remedy, index) => (
                    <li key={index} className="flex items-start gap-2.5 text-sm leading-relaxed md:text-base">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      <span className="min-w-0 break-words">{remedy}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </ReportDisplay>
      )}
    </div>
  );
}
