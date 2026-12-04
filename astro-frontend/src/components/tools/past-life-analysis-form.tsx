'use client';

import { useActionState, useEffect, useRef } from 'react';
import { useFormStatus } from 'react-dom';
import { pastLifeAnalysisAction, type FormState } from '@/app/tools/past-life-analysis/actions';
import type { PastLifeAnalysisOutput } from '@/ai/flows/past-life-analysis-flow';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Hourglass, Sparkles, MapPin, Briefcase, Scale } from 'lucide-react';
import { ReportDisplay } from '@/components/tools/report-display';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" size="lg" disabled={pending} className="w-full">
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Analyzing Past Life...
        </>
      ) : (
        <>
          <Hourglass className="mr-2 h-4 w-4" /> Reveal My Past Life
        </>
      )}
    </Button>
  );
}

const initialState: FormState = {
  message: '',
};

function ResultDisplay({ result }: { result: PastLifeAnalysisOutput }) {
    const facts = [
        { icon: Hourglass, label: 'Era', value: result.era },
        { icon: MapPin, label: 'Location', value: result.location },
        { icon: Briefcase, label: 'Profession', value: result.profession },
    ];
    return (
        <ReportDisplay title="Past Life Analysis" fileName="past-life-analysis-report">
            <div className="m3-card space-y-6 p-5 md:p-6">
                <div className="text-center">
                    <p className="eyebrow">
                        <Sparkles className="h-3.5 w-3.5" /> Your Previous Incarnation
                    </p>
                    <p className="mt-3 break-words font-headline text-3xl font-extrabold text-gold md:text-4xl">{result.profession}</p>
                    <p className="mt-2 text-sm text-muted-foreground md:text-base">
                        In the {result.era} in {result.location}, you were a {result.profession}.
                    </p>
                </div>

                <div className="grid gap-3 sm:grid-cols-3">
                    {facts.map(({ icon: Icon, label, value }) => (
                        <div key={label} className="flex min-w-0 items-center gap-3 rounded-2xl bg-[hsl(var(--gold-soft))]/40 p-3">
                            <span className="icon-tile h-10 w-10 shrink-0"><Icon className="h-5 w-5" /></span>
                            <div className="min-w-0">
                                <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">{label}</p>
                                <p className="break-words text-sm font-semibold">{value}</p>
                            </div>
                        </div>
                    ))}
                </div>

                <div>
                    <p className="eyebrow mb-2">Your story</p>
                    <p className="whitespace-pre-wrap text-sm leading-relaxed text-foreground/85 md:text-base">{result.story}</p>
                </div>

                <div className="rounded-2xl border border-[hsl(var(--gold-ink))]/20 bg-[hsl(var(--gold-soft))]/40 p-4 md:p-5">
                    <p className="eyebrow mb-1">
                        <Scale className="h-3.5 w-3.5" /> Your Karmic Lesson
                    </p>
                    <p className="mb-3 text-sm text-muted-foreground">This is the primary lesson your soul is working to resolve in this lifetime.</p>
                    <p className="whitespace-pre-wrap text-sm leading-relaxed text-foreground/85 md:text-base">{result.karmicLesson}</p>
                </div>
            </div>
        </ReportDisplay>
    )
}

export function PastLifeAnalysisForm() {
  const [state, formAction] = useActionState(pastLifeAnalysisAction, initialState);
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
