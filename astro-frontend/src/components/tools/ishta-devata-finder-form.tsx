'use client';

import { useActionState, useEffect, useRef } from 'react';
import { useFormStatus } from 'react-dom';
import { ishtaDevataAction, type FormState } from '@/app/tools/ishta-devata-finder/actions';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Sparkles, Sun, Flower2 } from 'lucide-react';
import { ReportDisplay } from '@/components/tools/report-display';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" size="lg" disabled={pending} className="w-full">
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Finding...
        </>
      ) : (
        <>
          <Sparkles className="mr-2 h-4 w-4" /> Find My Ishta Devata
        </>
      )}
    </Button>
  );
}

const initialState: FormState = {
  message: '',
};

export function IshtaDevataFinderForm() {
  const [state, formAction] = useActionState(ishtaDevataAction, initialState);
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
        <ReportDisplay title="Ishta Devata Report" fileName="ishta-devata-report">
          <div className="rounded-2xl border bg-[hsl(var(--gold-soft))]/40 p-5 md:p-6">
            <p className="eyebrow">
              <Sparkles className="h-3.5 w-3.5" /> Your guiding deity
            </p>
            <p className="mt-2 break-words font-headline text-4xl font-extrabold text-gold">{state.result.ishtaDevata}</p>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <div className="flex items-center gap-3 rounded-xl border bg-card p-3">
                <span className="icon-tile h-10 w-10 shrink-0"><Sun className="h-5 w-5" /></span>
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Atmakaraka</p>
                  <p className="truncate font-headline text-lg font-bold">{state.result.atmakaraka}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 rounded-xl border bg-card p-3">
                <span className="icon-tile h-10 w-10 shrink-0"><Flower2 className="h-5 w-5" /></span>
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Ishta Devata</p>
                  <p className="truncate font-headline text-lg font-bold">{state.result.ishtaDevata}</p>
                </div>
              </div>
            </div>
            <div className="mt-5 border-t pt-4">
              <p className="eyebrow">What it means</p>
              <p className="mt-2 whitespace-pre-wrap break-words leading-relaxed text-muted-foreground">{state.result.description}</p>
            </div>
          </div>
        </ReportDisplay>
      )}
    </div>
  );
}
