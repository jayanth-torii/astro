'use client';

import { useActionState, useEffect } from 'react';
import { useFormStatus } from 'react-dom';
import { loShuGridAction, type FormState } from '@/app/tools/lo-shu-grid/actions';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Calculator, Sparkles, CircleDashed } from 'lucide-react';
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
          <Calculator className="mr-2 h-4 w-4" /> Calculate Grid
        </>
      )}
    </Button>
  );
}

const initialState: FormState = {
  message: '',
};

export function LoShuGridForm() {
  const [state, formAction] = useActionState(loShuGridAction, initialState);
  const { toast } = useToast();

  useEffect(() => {
    if (state.message && !state.grid) {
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
      {state.grid && (
        <ReportDisplay title="Lo Shu Grid Report" fileName="lo-shu-grid-report">
          <div className="rounded-2xl border bg-[hsl(var(--gold-soft))]/40 p-5 md:p-6">
            <p className="eyebrow">
              <Sparkles className="h-3.5 w-3.5" /> Your Lo Shu Grid
            </p>
            <div className="mt-5 md:grid md:grid-cols-[auto,1fr] md:items-center md:gap-8">
              <div className="mx-auto grid h-56 w-56 max-w-full grid-cols-3 gap-1.5 rounded-2xl border bg-card p-1.5 shadow-sm">
                {state.grid.flat().map((cellContent, index) => (
                  <div
                    key={index}
                    className={cellContent
                      ? 'flex min-w-0 items-center justify-center break-all rounded-xl bg-[hsl(var(--gold-soft))] font-headline text-xl font-extrabold text-[hsl(var(--gold-ink))]'
                      : 'flex items-center justify-center rounded-xl border border-dashed text-muted-foreground'}
                  >
                    {cellContent || <span aria-hidden="true">-</span>}
                  </div>
                ))}
              </div>

              <div className="mt-5 space-y-3 md:mt-0">
                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-xl border bg-card p-3">
                    <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Psychic Number</p>
                    <p className="mt-1 font-headline text-4xl font-extrabold text-gold">{state.psychicNumber}</p>
                  </div>
                  <div className="rounded-xl border bg-card p-3">
                    <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Destiny Number</p>
                    <p className="mt-1 font-headline text-4xl font-extrabold text-gold">{state.destinyNumber}</p>
                  </div>
                </div>

                {state.missingNumbers && state.missingNumbers.length > 0 && (
                  <div className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-amber-800">
                    <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider">
                      <CircleDashed className="h-4 w-4" /> Missing Numbers
                    </p>
                    <p className="mt-1 font-headline text-xl font-bold">{state.missingNumbers.join(', ')}</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </ReportDisplay>
      )}
    </div>
  );
}
