'use client';

import { useActionState, useEffect } from 'react';
import { useFormStatus } from 'react-dom';
import { zodiacCompatibilityAction, type FormState } from '@/app/tools/zodiac-compatibility/actions';
import type { ZodiacCompatibilityOutput } from '@/ai/flows/zodiac-compatibility';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Heart, Handshake, Briefcase, Sparkles } from 'lucide-react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { ReportDisplay } from '@/components/tools/report-display';

const zodiacSigns = [
  'Aries', 'Taurus', 'Gemini', 'Cancer', 'Leo', 'Virgo', 
  'Libra', 'Scorpio', 'Sagittarius', 'Capricorn', 'Aquarius', 'Pisces'
];

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" size="lg" disabled={pending} className="w-full">
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Checking...
        </>
      ) : (
        <>
          <Heart className="mr-2 h-4 w-4" /> Check Compatibility
        </>
      )}
    </Button>
  );
}

const initialState: FormState = {
  message: '',
};

function ResultDisplay({ result, inputSigns }: { result: ZodiacCompatibilityOutput, inputSigns: { sign1: string, sign2: string } }) {
    const scorePercentage = result.score;
    let scoreColor = 'text-emerald-600 dark:text-emerald-400';
    if (scorePercentage < 70) scoreColor = 'text-primary';
    if (scorePercentage < 40) scoreColor = 'text-amber-600 dark:text-amber-400';

    const sections = [
        { value: 'love', icon: Heart, title: 'Love & Romance', text: result.love },
        { value: 'friendship', icon: Handshake, title: 'Friendship', text: result.friendship },
        { value: 'communication', icon: Briefcase, title: 'Communication & Work', text: result.communication },
    ];

    return (
        <ReportDisplay title={`Compatibility Report: ${inputSigns.sign1} & ${inputSigns.sign2}`} fileName={`${inputSigns.sign1}-${inputSigns.sign2}-compatibility`}>
            <div className="m3-card space-y-6 p-5 md:p-6">
                <div className="flex flex-col items-center text-center">
                    <p className="eyebrow">
                        <Sparkles className="h-3.5 w-3.5" /> Overall Compatibility Score
                    </p>
                    <p className="mt-2 break-words font-headline text-2xl font-extrabold md:text-3xl">
                        {inputSigns.sign1} <span className="text-gold">&amp;</span> {inputSigns.sign2}
                    </p>
                    <div className="relative mx-auto mt-4 flex h-40 w-40 items-center justify-center">
                        <svg className="h-full w-full" viewBox="0 0 36 36">
                            <path
                                className="text-[hsl(var(--gold-soft))] stroke-current"
                                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                                fill="none"
                                strokeWidth="3"
                            />
                            <path
                                className={`${scoreColor} stroke-current`}
                                strokeDasharray={`${scorePercentage}, 100`}
                                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                                fill="none"
                                strokeLinecap="round"
                                strokeWidth="3"
                                transform="rotate(-90 18 18)"
                            />
                        </svg>
                        <div className="absolute text-center">
                            <span className="font-headline text-4xl font-extrabold text-gold">{result.score}</span>
                            <span className="text-lg font-semibold text-muted-foreground">/100</span>
                        </div>
                    </div>
                    <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-muted-foreground md:text-base">{result.summary}</p>
                </div>

                <Accordion type="single" collapsible defaultValue="love" className="w-full">
                    {sections.map(({ value, icon: Icon, title, text }) => (
                        <AccordionItem key={value} value={value}>
                            <AccordionTrigger className="min-h-11 text-left">
                                <span className="flex items-center gap-3">
                                    <span className="icon-tile h-9 w-9 shrink-0"><Icon className="h-5 w-5" /></span>
                                    <span className="text-base font-semibold md:text-lg">{title}</span>
                                </span>
                            </AccordionTrigger>
                            <AccordionContent className="text-sm leading-relaxed text-foreground/85 md:text-base">{text}</AccordionContent>
                        </AccordionItem>
                    ))}
                </Accordion>
            </div>
        </ReportDisplay>
    )
}

export function ZodiacCompatibilityForm() {
  const [state, formAction] = useActionState(zodiacCompatibilityAction, initialState);
  const { toast } = useToast();

  useEffect(() => {
    if (state.message && !state.result) {
      toast({
        title: 'Heads up!',
        description: state.message,
        variant: 'destructive',
      });
    }
  }, [state, toast]);

  return (
    <div>
      <form action={formAction} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="sign1" className="text-sm font-semibold">First Sign</Label>
            <Select name="sign1" required>
                <SelectTrigger id="sign1">
                    <SelectValue placeholder="Select a sign" />
                </SelectTrigger>
                <SelectContent>
                    {zodiacSigns.map(sign => (
                        <SelectItem key={sign} value={sign}>{sign}</SelectItem>
                    ))}
                </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="sign2" className="text-sm font-semibold">Second Sign</Label>
             <Select name="sign2" required>
                <SelectTrigger id="sign2">
                    <SelectValue placeholder="Select a sign" />
                </SelectTrigger>
                <SelectContent>
                    {zodiacSigns.map(sign => (
                        <SelectItem key={sign} value={sign}>{sign}</SelectItem>
                    ))}
                </SelectContent>
            </Select>
          </div>
        </div>
        <SubmitButton />
      </form>
      {state.result && state.inputSigns && <ResultDisplay result={state.result} inputSigns={state.inputSigns} />}
    </div>
  );
}
