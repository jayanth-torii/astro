'use client';

import { useActionState, useEffect, useRef } from 'react';
import { useFormStatus } from 'react-dom';
import { getHoroscopeAction, type FormState } from '@/app/tools/daily-horoscope/actions';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Sparkles } from 'lucide-react';
import { ReportDisplay } from '@/components/tools/report-display';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" size="lg" disabled={pending} className="w-full">
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Generating...
        </>
      ) : (
        <>
          <Sparkles className="mr-2 h-4 w-4" /> Get My Horoscope
        </>
      )}
    </Button>
  );
}

const initialState: FormState = {
  message: '',
};

export function DailyHoroscopeForm() {
  const [state, formAction] = useActionState(getHoroscopeAction, initialState);
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.message && !state.horoscope) {
      toast({
        title: 'Error',
        description: state.message,
        variant: 'destructive',
      });
    }
    if (state.horoscope) {
      formRef.current?.reset();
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
      {state.horoscope && (
        <ReportDisplay title="Personal Daily Horoscope" fileName="daily-horoscope-report">
          <div className="rounded-2xl border bg-[hsl(var(--gold-soft))]/40 p-5 md:p-6">
            <div className="flex items-center gap-3">
              <span className="icon-tile h-11 w-11 shrink-0"><Sparkles className="h-5 w-5" /></span>
              <div className="min-w-0">
                <p className="eyebrow">Today&apos;s reading</p>
                <h3 className="font-headline text-2xl font-extrabold text-gold">Your Personal Horoscope</h3>
              </div>
            </div>
            <p className="mt-4 whitespace-pre-wrap break-words leading-relaxed text-muted-foreground">
              {state.horoscope}
            </p>
          </div>
        </ReportDisplay>
      )}
    </div>
  );
}
