'use client';

import { useActionState, useEffect, useRef } from 'react';
import { useFormStatus } from 'react-dom';
import { sadeSatiAction, type FormState } from '@/app/tools/sade-sati-calculator/actions';
import type { SadeSatiOutput } from '@/ai/flows/sade-sati-calculator';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Scale, ListOrdered, ShieldCheck, ShieldAlert, Sparkles, History, CalendarClock, CheckCircle2, ArrowRight } from 'lucide-react';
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
          <Scale className="mr-2 h-4 w-4" /> Calculate Sade Sati
        </>
      )}
    </Button>
  );
}

const initialState: FormState = {
  message: '',
};

/** Start -> end date rows; stacks cleanly on phones (no table overflow). */
function PeriodList({ periods, idPrefix }: { periods: SadeSatiOutput['pastSadeSatiPeriods']; idPrefix: string }) {
    return (
        <ul className="space-y-2">
            {periods.map((p, i) => (
                <li key={`${idPrefix}-${i}`} className="flex flex-wrap items-center gap-x-3 gap-y-1 rounded-xl border bg-card px-4 py-3 text-sm">
                    <span className="min-w-0">
                        <span className="block text-xs font-semibold uppercase tracking-wide text-muted-foreground">Start Date</span>
                        <span className="font-semibold">{p.startDate}</span>
                    </span>
                    <ArrowRight className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden="true" />
                    <span className="min-w-0">
                        <span className="block text-xs font-semibold uppercase tracking-wide text-muted-foreground">End Date</span>
                        <span className="font-semibold">{p.endDate}</span>
                    </span>
                </li>
            ))}
        </ul>
    );
}

function ResultDisplay({ result }: { result: SadeSatiOutput }) {
    return (
        <ReportDisplay title="Sade Sati Analysis" fileName="sade-sati-report">
            <div className="m3-card space-y-6 p-5 md:p-6">
                <div
                    className={`flex items-start gap-3 rounded-2xl border p-4 ${
                        result.isCurrentlyInSadeSati
                            ? 'border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-900 dark:bg-amber-950/40 dark:text-amber-300'
                            : 'border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-300'
                    }`}
                >
                    {result.isCurrentlyInSadeSati ? <ShieldAlert className="h-7 w-7 shrink-0" /> : <ShieldCheck className="h-7 w-7 shrink-0" />}
                    <div className="min-w-0">
                        <p className="font-headline text-lg font-extrabold md:text-xl">
                            {result.isCurrentlyInSadeSati ? 'You are currently in Sade Sati' : 'You are not in Sade Sati'}
                        </p>
                        {result.isCurrentlyInSadeSati && result.currentSadeSatiDetails && (
                            <p className="mt-0.5 text-sm font-medium">{result.currentSadeSatiDetails.startDate} - {result.currentSadeSatiDetails.endDate}</p>
                        )}
                    </div>
                </div>

                <div className="rounded-2xl bg-[hsl(var(--gold-soft))]/40 p-4 md:p-5">
                    <p className="eyebrow">
                        <Sparkles className="h-3.5 w-3.5" /> Analysis for Moon Sign
                    </p>
                    <p className="mt-1 font-headline text-4xl font-extrabold text-gold break-words">{result.moonSign}</p>
                    <p className="mt-3 whitespace-pre-wrap text-sm leading-relaxed text-foreground/85 md:text-base">{result.description}</p>
                </div>

                {(result.pastSadeSatiPeriods.length > 0 || result.futureSadeSatiPeriods.length > 0) && (
                    <div className="grid gap-5 md:grid-cols-2">
                        {result.pastSadeSatiPeriods.length > 0 && (
                            <div>
                                <p className="eyebrow mb-3">
                                    <History className="h-3.5 w-3.5" /> Past Sade Sati Periods
                                </p>
                                <PeriodList periods={result.pastSadeSatiPeriods} idPrefix="past" />
                            </div>
                        )}
                        {result.futureSadeSatiPeriods.length > 0 && (
                            <div>
                                <p className="eyebrow mb-3">
                                    <CalendarClock className="h-3.5 w-3.5" /> Future Sade Sati Periods
                                </p>
                                <PeriodList periods={result.futureSadeSatiPeriods} idPrefix="future" />
                            </div>
                        )}
                    </div>
                )}

                {result.remedies.length > 0 && (
                    <div>
                        <p className="eyebrow mb-3">
                            <ListOrdered className="h-3.5 w-3.5" /> Suggested Remedies
                        </p>
                        <ul className="space-y-2.5">
                            {result.remedies.map((remedy, index) => (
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
    );
}

export function SadeSatiCalculatorForm() {
  const [state, formAction] = useActionState(sadeSatiAction, initialState);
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
      {state.result && <ResultDisplay result={state.result} />}
    </div>
  );
}
