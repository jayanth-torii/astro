'use client';

import { useActionState, useEffect, useRef } from 'react';
import { useFormStatus } from 'react-dom';
import { moonSignAction, type FormState } from '@/app/tools/moon-sign-calculator/actions';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Moon, Sparkles, Crown } from 'lucide-react';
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
          <Moon className="mr-2 h-4 w-4" /> Find My Moon Sign
        </>
      )}
    </Button>
  );
}

const initialState: FormState = {
  message: '',
};

export function MoonSignCalculatorForm() {
  const [state, formAction] = useActionState(moonSignAction, initialState);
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
            placeholder="e.g., New York, USA"
            required
          />
        </div>
        <SubmitButton />
      </form>
      {state.result && (
        <ReportDisplay title="Moon Sign (Rashi) Report" fileName="moon-sign-report">
          <div className="m3-card space-y-6 p-5 md:p-6">
            <div className="flex flex-col items-center text-center">
              <p className="eyebrow">
                <Sparkles className="h-3.5 w-3.5" /> Your Moon Sign (Rashi)
              </p>
              <span className="icon-tile mt-4 h-16 w-16 text-4xl leading-none" aria-hidden="true">
                {state.result.symbol}
              </span>
              <p className="mt-3 font-headline text-4xl font-extrabold text-gold break-words">{state.result.moonSign}</p>
              <p className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-[hsl(var(--gold-soft))] px-3 py-1 text-sm font-semibold text-[hsl(var(--gold-ink))]">
                <Crown className="h-4 w-4" /> Lord: {state.result.lord}
              </p>
            </div>
            <div className="rounded-2xl bg-[hsl(var(--gold-soft))]/40 p-4 md:p-5">
              <p className="eyebrow mb-2">
                <Moon className="h-3.5 w-3.5" /> About your Moon sign
              </p>
              <p className="whitespace-pre-wrap text-sm leading-relaxed text-foreground/85 md:text-base">{state.result.description}</p>
            </div>
          </div>
        </ReportDisplay>
      )}
    </div>
  );
}
