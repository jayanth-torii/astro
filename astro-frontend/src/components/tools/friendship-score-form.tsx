'use client';

import { useActionState, useEffect } from 'react';
import { useFormStatus } from 'react-dom';
import { friendshipScoreAction, type FriendshipFormState } from '@/app/tools/friendship-score/actions';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Users, Sparkles } from 'lucide-react';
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
          <Users className="mr-2 h-4 w-4" /> Calculate Score
        </>
      )}
    </Button>
  );
}

const initialState: FriendshipFormState = {
  message: '',
};

const getFriendshipMessage = (score?: number): string => {
    if (score === undefined) return '';
    if (score > 85) return 'Best friends forever! Your bond is incredibly strong.';
    if (score > 70) return 'A great friendship! You two get along very well.';
    if (score > 50) return 'A solid friendship. You have a good connection.';
    return 'A fine friendship with potential to grow even stronger.';
}

export function FriendshipScoreForm() {
  const [state, formAction] = useActionState(friendshipScoreAction, initialState);
  const { toast } = useToast();

  useEffect(() => {
    if (state.message && !state.score) {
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
            <Label className="text-sm font-semibold" htmlFor="name1_friend">First Name</Label>
            <Input id="name1_friend" name="name1" type="text" placeholder="E.g., Alex" required />
          </div>
          <div className="space-y-2">
            <Label className="text-sm font-semibold" htmlFor="name2_friend">Second Name</Label>
            <Input id="name2_friend" name="name2" type="text" placeholder="E.g., Sam" required />
          </div>
        </div>
        <SubmitButton />
      </form>
      {state.score !== undefined && state.names && (
        <ReportDisplay title="Friendship Score Result" fileName="friendship-score-report">
          <div className="rounded-2xl border bg-[hsl(var(--gold-soft))]/40 p-5 text-center md:p-6">
            <p className="eyebrow justify-center">
              <Sparkles className="h-3.5 w-3.5" /> Friendship between
            </p>
            <p className="mt-2 break-words font-headline text-lg font-bold">{state.names.name1} &amp; {state.names.name2}</p>
            <p className="my-4 font-headline text-7xl font-extrabold leading-none text-gold">{state.score}%</p>
            <div className="mx-auto h-2 w-full max-w-xs overflow-hidden rounded-full bg-muted">
              <div className="h-full rounded-full bg-primary" style={{ width: `${Math.min(Math.max(state.score, 0), 100)}%` }} />
            </div>
            <p className="mx-auto mt-4 flex max-w-sm items-start justify-center gap-2 text-left text-sm font-medium text-muted-foreground">
              <Users className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <span>{getFriendshipMessage(state.score)}</span>
            </p>
          </div>
        </ReportDisplay>
      )}
    </div>
  );
}
