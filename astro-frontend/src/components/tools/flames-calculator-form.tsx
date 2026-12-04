'use client';

import { useActionState, useEffect } from 'react';
import { useFormStatus } from 'react-dom';
import * as React from 'react';
import { flamesAction, type FlamesFormState } from '@/app/tools/flames-calculator/actions';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Flame, Heart, Handshake, Diamond, UserX, Users, Sparkles } from 'lucide-react';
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
          <Flame className="mr-2 h-4 w-4" /> Calculate FLAMES
        </>
      )}
    </Button>
  );
}

const initialState: FlamesFormState = {
  message: '',
};

const resultIcons: Record<string, React.ElementType> = {
    Friendship: Handshake,
    Love: Heart,
    Affection: Heart,
    Marriage: Diamond,
    Enemy: UserX,
    Siblings: Users,
}

export function FlamesCalculatorForm() {
  const [state, formAction] = useActionState(flamesAction, initialState);
  const { toast } = useToast();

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
      <form action={formAction} className="space-y-4">
        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <Label className="text-sm font-semibold" htmlFor="name1_flames">First Name</Label>
            <Input id="name1_flames" name="name1" type="text" placeholder="E.g., Chris" required />
          </div>
          <div className="space-y-2">
            <Label className="text-sm font-semibold" htmlFor="name2_flames">Second Name</Label>
            <Input id="name2_flames" name="name2" type="text" placeholder="E.g., Pat" required />
          </div>
        </div>
        <SubmitButton />
      </form>
      {state.result && state.names && (
        <ReportDisplay title="FLAMES Game Result" fileName="flames-report">
          <div className="rounded-2xl border bg-[hsl(var(--gold-soft))]/40 p-5 text-center md:p-6">
            <p className="eyebrow justify-center">
              <Sparkles className="h-3.5 w-3.5" /> Relationship between
            </p>
            <p className="mt-2 break-words font-headline text-lg font-bold">{state.names.name1} &amp; {state.names.name2}</p>
            <div className="mt-5 flex flex-col items-center gap-3">
              {resultIcons[state.result] && (
                <span className="icon-tile glow h-16 w-16 rounded-2xl">
                  {React.createElement(resultIcons[state.result], { className: "h-8 w-8" })}
                </span>
              )}
              <p className="font-headline text-4xl font-extrabold text-gold">{state.result}</p>
            </div>
          </div>
        </ReportDisplay>
      )}
    </div>
  );
}
