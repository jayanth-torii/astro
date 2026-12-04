'use client';

import { useActionState, useEffect, useRef } from 'react';
import { useFormStatus } from 'react-dom';
import { kundliGeneratorAction, type FormState } from '@/app/tools/kundli/actions';
import type { KundliGeneratorOutput } from '@/ai/flows/kundli-generator';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Orbit, Sparkles, Sun, Moon, Star, Compass, Home, Hourglass, ScrollText, type LucideIcon } from 'lucide-react';
import { ReportDisplay } from '@/components/tools/report-display';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" size="lg" disabled={pending} className="w-full">
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Generating Chart...
        </>
      ) : (
        <>
          <Orbit className="mr-2 h-4 w-4" /> Generate Kundli
        </>
      )}
    </Button>
  );
}

const initialState: FormState = {
  message: '',
};

function ReportSection({ icon: Icon, label, children }: { icon: LucideIcon; label: string; children: React.ReactNode }) {
    return (
        <section className="m3-card p-4 md:p-6">
            <h3 className="eyebrow">
                <Icon className="h-3.5 w-3.5" /> {label}
            </h3>
            <div className="mt-3">{children}</div>
        </section>
    );
}

function ResultDisplay({ result }: { result: KundliGeneratorOutput }) {
    const core: { label: string; value: string; icon: LucideIcon }[] = [
        { label: 'Ascendant', value: result.ascendant, icon: Compass },
        { label: 'Sun Sign', value: result.sunSign, icon: Sun },
        { label: 'Moon Sign', value: result.moonSign, icon: Moon },
        { label: 'Nakshatra', value: result.nakshatra, icon: Star },
    ];

    return (
        <ReportDisplay title="Vedic Kundli Report" fileName="kundli-report">
            <div className="space-y-4 md:space-y-6">
                <div className="rounded-2xl border bg-[hsl(var(--gold-soft))]/40 p-5 md:p-6">
                    <p className="eyebrow">
                        <Sparkles className="h-3.5 w-3.5" /> Core Details
                    </p>
                    <p className="mt-2 text-sm text-muted-foreground">Ascendant (Lagna)</p>
                    <p className="break-words font-headline text-4xl font-extrabold text-gold">{result.ascendant}</p>
                    <div className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-4">
                        {core.map(({ label, value, icon: Icon }) => (
                            <div key={label} className="min-w-0 rounded-xl border bg-card p-3">
                                <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                                    <Icon className="h-3.5 w-3.5 shrink-0 text-primary" /> <span className="truncate">{label}</span>
                                </p>
                                <p className="mt-1 break-words font-headline text-base font-bold">{value}</p>
                            </div>
                        ))}
                    </div>
                </div>

                <ReportSection icon={Orbit} label="Planetary Positions">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Planet</TableHead>
                                <TableHead>Sign</TableHead>
                                <TableHead>House</TableHead>
                                <TableHead className="text-right">Degrees</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {result.planetaryPositions.map((p) => (
                                <TableRow key={p.planet}>
                                    <TableCell className="font-medium">
                                        {p.planet}{' '}
                                        {p.isRetrograde ? <span className="text-xs font-semibold text-[hsl(var(--gold-ink))]">(R)</span> : ''}
                                    </TableCell>
                                    <TableCell>{p.sign}</TableCell>
                                    <TableCell>{p.house}</TableCell>
                                    <TableCell className="text-right tabular-nums">{p.degrees.toFixed(2)}°</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </ReportSection>

                <ReportSection icon={Home} label="House (Bhava) Details">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>House</TableHead>
                                <TableHead>Sign</TableHead>
                                <TableHead>Planets</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {result.housePositions.map((h) => (
                                <TableRow key={h.house}>
                                    <TableCell className="font-medium">{h.house}</TableCell>
                                    <TableCell>{h.sign}</TableCell>
                                    <TableCell>{h.planets.join(', ') || '-'}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </ReportSection>

                <ReportSection icon={Hourglass} label="Vimshottari Dasha Periods">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Dasha Lord</TableHead>
                                <TableHead>Start Date</TableHead>
                                <TableHead>End Date</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {result.vimshottariDasha.map((d) => (
                                <TableRow key={d.planet}>
                                    <TableCell className="font-medium">{d.planet}</TableCell>
                                    <TableCell className="whitespace-nowrap">{d.startDate}</TableCell>
                                    <TableCell className="whitespace-nowrap">{d.endDate}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </ReportSection>

                <ReportSection icon={ScrollText} label="Basic Interpretation">
                    <p className="whitespace-pre-wrap break-words leading-relaxed text-muted-foreground">{result.basicInterpretation}</p>
                </ReportSection>
            </div>
        </ReportDisplay>
    )
}

export function KundliGeneratorForm() {
  const [state, formAction] = useActionState(kundliGeneratorAction, initialState);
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
