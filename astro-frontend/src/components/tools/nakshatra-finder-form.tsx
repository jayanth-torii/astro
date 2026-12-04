'use client';

import { useActionState, useEffect, useRef } from 'react';
import { useFormStatus } from 'react-dom';
import { nakshatraAction, type FormState } from '@/app/tools/nakshatra-finder/actions';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Star, Sparkles, Hash } from 'lucide-react';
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
          <Star className="mr-2 h-4 w-4" /> Find My Nakshatra
        </>
      )}
    </Button>
  );
}

const initialState: FormState = {
  message: '',
};

export function NakshatraFinderForm() {
  const [state, formAction] = useActionState(nakshatraAction, initialState);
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
        <ReportDisplay title="Nakshatra (Birth Star) Report" fileName="nakshatra-report">
          <div className="m3-card space-y-6 p-5 md:p-6">
            <div className="flex flex-col items-center text-center">
              <p className="eyebrow">
                <Sparkles className="h-3.5 w-3.5" /> Your Birth Star
              </p>
              <span className="icon-tile mt-4 h-14 w-14" aria-hidden="true">
                <Star className="h-7 w-7" />
              </span>
              <p className="mt-3 font-headline text-4xl font-extrabold text-gold break-words">{state.result.nakshatra}</p>
              <p className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-[hsl(var(--gold-soft))] px-3 py-1 text-sm font-semibold text-[hsl(var(--gold-ink))]">
                <Hash className="h-4 w-4" /> Pada {state.result.pada}
              </p>
            </div>
            <div className="rounded-2xl bg-[hsl(var(--gold-soft))]/40 p-4 md:p-5">
              <p className="eyebrow mb-2">
                <Star className="h-3.5 w-3.5" /> About your Nakshatra
              </p>
              <p className="whitespace-pre-wrap text-sm leading-relaxed text-foreground/85 md:text-base">{state.result.description}</p>
            </div>
          </div>
        </ReportDisplay>
      )}
    </div>
  );
}
