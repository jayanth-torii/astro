'use client';

import { useActionState, useEffect, useRef } from 'react';
import { useFormStatus } from 'react-dom';
import { karakaFinderAction, type FormState } from '@/app/tools/karaka-finder/actions';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Gem, Sparkles, Sun, HeartHandshake } from 'lucide-react';
import { ReportDisplay } from '@/components/tools/report-display';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" size="lg" disabled={pending} className="w-full">
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Finding Karakas...
        </>
      ) : (
        <>
          <Gem className="mr-2 h-4 w-4" /> Find My Karakas
        </>
      )}
    </Button>
  );
}

const initialState: FormState = {
  message: '',
};

export function KarakaFinderForm() {
  const [state, formAction] = useActionState(karakaFinderAction, initialState);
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
        <ReportDisplay title="Jaimini Karakas Report" fileName="karakas-report">
          <div className="rounded-2xl border bg-[hsl(var(--gold-soft))]/40 p-5 md:p-6">
            <p className="eyebrow">
              <Sparkles className="h-3.5 w-3.5" /> Your Jaimini Karakas
            </p>
            <div className="mt-4 grid gap-4">
              <div className="rounded-xl border bg-card p-4">
                <div className="flex items-center gap-3">
                  <span className="icon-tile h-10 w-10 shrink-0"><Sun className="h-5 w-5" /></span>
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Atmakaraka</p>
                </div>
                <p className="mt-3 break-words font-headline text-3xl font-extrabold text-gold">{state.result.atmakaraka}</p>
                <p className="mt-2 break-words text-sm leading-relaxed text-muted-foreground">{state.result.atmakarakaDescription}</p>
              </div>
              <div className="rounded-xl border bg-card p-4">
                <div className="flex items-center gap-3">
                  <span className="icon-tile h-10 w-10 shrink-0"><HeartHandshake className="h-5 w-5" /></span>
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Darakaraka</p>
                </div>
                <p className="mt-3 break-words font-headline text-3xl font-extrabold text-gold">{state.result.darakaraka}</p>
                <p className="mt-2 break-words text-sm leading-relaxed text-muted-foreground">{state.result.darakarakaDescription}</p>
              </div>
            </div>
          </div>
        </ReportDisplay>
      )}
    </div>
  );
}
