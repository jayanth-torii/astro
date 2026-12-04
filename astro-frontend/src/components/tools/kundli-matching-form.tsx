'use client';

import { useActionState, useEffect, useRef } from 'react';
import { useFormStatus } from 'react-dom';
import { kundliMatchingAction, type FormState } from '@/app/tools/kundli-matching/actions';
import type { KundliMatchingOutput } from '@/ai/flows/kundli-matching';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { useToast } from '@/hooks/use-toast';
import { Loader2, HeartHandshake, ShieldAlert, ShieldCheck, Sparkles, ListChecks, ScrollText, User } from 'lucide-react';
import { ReportDisplay } from '@/components/tools/report-display';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" size="lg" disabled={pending} className="w-full">
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Matching...
        </>
      ) : (
        <>
          <HeartHandshake className="mr-2 h-4 w-4" /> Match Kundli
        </>
      )}
    </Button>
  );
}

const initialState: FormState = {
  message: '',
};

function ResultDisplay({ result }: { result: KundliMatchingOutput }) {
    const scorePercentage = (result.totalScore / 36) * 100;
    const doshaClear = result.mangalDoshaAnalysis.isCancelled || (!result.mangalDoshaAnalysis.boyHasDosha && !result.mangalDoshaAnalysis.girlHasDosha);

    return (
        <ReportDisplay title="Kundli Matching Report" fileName="kundli-matching-report">
            <div className="space-y-4 md:space-y-6">
                <div className="rounded-2xl border bg-[hsl(var(--gold-soft))]/40 p-5 md:p-8">
                    <div className="flex flex-col items-center gap-6 text-center md:flex-row md:text-left">
                        <div className="relative flex h-40 w-40 shrink-0 items-center justify-center">
                            <svg className="h-full w-full" viewBox="0 0 36 36">
                                <path
                                    className="text-primary/15 stroke-current"
                                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                                    fill="none"
                                    strokeWidth="3"
                                />
                                <path
                                    className="text-primary stroke-current"
                                    strokeDasharray={`${scorePercentage}, 100`}
                                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                                    fill="none"
                                    strokeLinecap="round"
                                    strokeWidth="3"
                                    transform="rotate(-90 18 18)"
                                />
                            </svg>
                            <div className="absolute text-center">
                                <span className="font-headline text-4xl font-extrabold text-gold">{result.totalScore}</span>
                                <span className="text-lg text-muted-foreground"> / 36</span>
                            </div>
                        </div>
                        <div className="min-w-0">
                            <p className="eyebrow justify-center md:justify-start">
                                <Sparkles className="h-3.5 w-3.5" /> Compatibility Score
                            </p>
                            <p className="mt-2 break-words text-base leading-relaxed text-muted-foreground md:text-lg">{result.compatibilityMessage}</p>
                        </div>
                    </div>
                </div>

                <section className="m3-card p-4 md:p-6">
                    <h3 className="eyebrow">
                        <ListChecks className="h-3.5 w-3.5" /> Ashtakoota Milan Details
                    </h3>
                    <div className="mt-3">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Koota</TableHead>
                                    <TableHead>Boy</TableHead>
                                    <TableHead>Girl</TableHead>
                                    <TableHead className="text-right">Score</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {result.kootaScores.map((k) => {
                                    const strong = k.totalPoints > 0 && k.receivedPoints * 2 >= k.totalPoints;
                                    return (
                                        <TableRow key={k.name}>
                                            <TableCell className="font-medium">{k.name}</TableCell>
                                            <TableCell>{k.boyKoota}</TableCell>
                                            <TableCell>{k.girlKoota}</TableCell>
                                            <TableCell className="text-right">
                                                <span
                                                    className={strong
                                                        ? 'inline-block whitespace-nowrap rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold tabular-nums text-emerald-700'
                                                        : 'inline-block whitespace-nowrap rounded-full border border-amber-200 bg-amber-50 px-2.5 py-0.5 text-xs font-semibold tabular-nums text-amber-800'}
                                                >
                                                    {k.receivedPoints} / {k.totalPoints}
                                                </span>
                                            </TableCell>
                                        </TableRow>
                                    );
                                })}
                            </TableBody>
                        </Table>
                    </div>
                </section>

                <div className="grid gap-4 md:grid-cols-2 md:gap-6">
                    <section
                        className={doshaClear
                            ? 'rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-emerald-700 md:p-6'
                            : 'rounded-2xl border border-amber-200 bg-amber-50 p-4 text-amber-800 md:p-6'}
                    >
                        <h3 className="flex items-center gap-2 font-headline text-lg font-bold">
                            {doshaClear ? <ShieldCheck className="h-5 w-5" /> : <ShieldAlert className="h-5 w-5" />}
                            Mangal Dosha Analysis
                        </h3>
                        <p className="mt-2 whitespace-pre-wrap break-words text-sm leading-relaxed">{result.mangalDoshaAnalysis.conclusion}</p>
                    </section>

                    <section className="m3-card p-4 md:p-6">
                        <h3 className="eyebrow">
                            <ScrollText className="h-3.5 w-3.5" /> Final Conclusion
                        </h3>
                        <p className="mt-2 whitespace-pre-wrap break-words text-sm leading-relaxed text-muted-foreground">{result.conclusion}</p>
                    </section>
                </div>
            </div>
        </ReportDisplay>
    )
}

export function KundliMatchingForm() {
  const [state, formAction] = useActionState(kundliMatchingAction, initialState);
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
      <form ref={formRef} action={formAction} className="space-y-6">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6">
          {/* Boy's Details */}
          <div className="m3-card space-y-4 p-4 md:p-5">
            <h3 className="eyebrow"><User className="h-3.5 w-3.5" /> Boy&apos;s Details</h3>
            <div className="space-y-2">
              <Label className="text-sm font-semibold" htmlFor="boyName">Name</Label>
              <Input id="boyName" name="boyName" type="text" placeholder="e.g., Ram" required />
            </div>
            <div className="space-y-2">
              <Label className="text-sm font-semibold" htmlFor="boyBirthDate">Birth Date</Label>
              <Input id="boyBirthDate" name="boyBirthDate" type="date" required />
            </div>
            <div className="space-y-2">
              <Label className="text-sm font-semibold" htmlFor="boyBirthTime">Birth Time</Label>
              <Input id="boyBirthTime" name="boyBirthTime" type="time" required />
            </div>
            <div className="space-y-2">
              <Label className="text-sm font-semibold" htmlFor="boyBirthLocation">Birth Location</Label>
              <Input id="boyBirthLocation" name="boyBirthLocation" type="text" placeholder="e.g., Ayodhya, India" required />
            </div>
          </div>
          {/* Girl's Details */}
          <div className="m3-card space-y-4 p-4 md:p-5">
            <h3 className="eyebrow"><User className="h-3.5 w-3.5" /> Girl&apos;s Details</h3>
            <div className="space-y-2">
              <Label className="text-sm font-semibold" htmlFor="girlName">Name</Label>
              <Input id="girlName" name="girlName" type="text" placeholder="e.g., Sita" required />
            </div>
            <div className="space-y-2">
              <Label className="text-sm font-semibold" htmlFor="girlBirthDate">Birth Date</Label>
              <Input id="girlBirthDate" name="girlBirthDate" type="date" required />
            </div>
            <div className="space-y-2">
              <Label className="text-sm font-semibold" htmlFor="girlBirthTime">Birth Time</Label>
              <Input id="girlBirthTime" name="girlBirthTime" type="time" required />
            </div>
            <div className="space-y-2">
              <Label className="text-sm font-semibold" htmlFor="girlBirthLocation">Birth Location</Label>
              <Input id="girlBirthLocation" name="girlBirthLocation" type="text" placeholder="e.g., Janakpur, Nepal" required />
            </div>
          </div>
        </div>
        <div className="mx-auto w-full md:max-w-sm">
          <SubmitButton />
        </div>
      </form>
      {state.result && <ResultDisplay result={state.result} />}
    </div>
  );
}
