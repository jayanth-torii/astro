'use client';

import { useState, useEffect, useTransition } from 'react';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { getGeneralHoroscope } from './actions';
import { Skeleton } from '@/components/ui/skeleton';
import { cn } from '@/lib/utils';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Heart, Sparkles } from 'lucide-react';
import { BackButton } from '@/components/celestial/back-button';

export const zodiacSigns: Record<string, { symbol: string; name: string }> = {
  aries: { symbol: '♈', name: 'Aries' },
  taurus: { symbol: '♉', name: 'Taurus' },
  gemini: { symbol: '♊', name: 'Gemini' },
  cancer: { symbol: '♋', name: 'Cancer' },
  leo: { symbol: '♌', name: 'Leo' },
  virgo: { symbol: '♍', name: 'Virgo' },
  libra: { symbol: '♎', name: 'Libra' },
  scorpio: { symbol: '♏', name: 'Scorpio' },
  sagittarius: { symbol: '♐', name: 'Sagittarius' },
  capricorn: { symbol: '♑', name: 'Capricorn' },
  aquarius: { symbol: '♒', name: 'Aquarius' },
  pisces: { symbol: '♓', name: 'Pisces' },
};

const periods = ['Yesterday', 'Today', 'Tomorrow', 'Weekly', 'Monthly', 'Yearly'];

export function SignHoroscopeClient({ sign }: { sign: string }) {
  const signInfo = zodiacSigns[sign];
  const [isPending, startTransition] = useTransition();
  const [horoscope, setHoroscope] = useState('');
  const [error, setError] = useState('');
  const [selectedPeriod, setSelectedPeriod] = useState('Today');
  const [isLove, setIsLove] = useState(false);

  useEffect(() => {
    if (signInfo) {
      fetchHoroscope(selectedPeriod, isLove);
    }
  }, [selectedPeriod, isLove, sign, signInfo]);

  const fetchHoroscope = (period: string, love: boolean) => {
    if (!signInfo) return;
    startTransition(async () => {
      setError('');
      setHoroscope('');
      const result = await getGeneralHoroscope({
        sign: signInfo.name,
        period,
        type: love ? 'Love' : 'General',
      });
      if (result.horoscope) {
        setHoroscope(result.horoscope);
      } else {
        setError(result.message || 'Failed to fetch horoscope.');
      }
    });
  };

  if (!signInfo) {
    return null;
  }

  return (
    <div>
      <header className="relative isolate overflow-hidden">
        <div className="aurora" />
        <div className="container mx-auto px-4 pb-6 pt-4 md:px-6 md:pb-10 md:pt-8">
          <BackButton fallback="/horoscope" className="-ml-3 mb-2" />
          <div className="mx-auto max-w-3xl text-center">
            <span className="icon-tile rise glow mx-auto mb-4 h-20 w-20 rounded-[28px] md:h-24 md:w-24">
              <span
                className="font-['Segoe_UI_Symbol','Noto_Sans_Symbols_2','Apple_Symbols',serif] text-5xl leading-none md:text-6xl"
                aria-hidden="true"
              >
                {signInfo.symbol + '\uFE0E'}
              </span>
            </span>
            <p className="eyebrow rise justify-center" style={{ '--rise-delay': '40ms' } as React.CSSProperties}>
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" /> Horoscope
            </p>
            <h1
              className="rise mt-2 font-headline text-[1.85rem] font-extrabold leading-tight tracking-tight md:text-5xl"
              style={{ '--rise-delay': '80ms' } as React.CSSProperties}
            >
              <span className="text-gold">{signInfo.name}</span> Horoscope
            </h1>
          </div>
        </div>
      </header>

      <div className="container mx-auto max-w-4xl px-4 pb-12 md:px-6 md:pb-20">
        <div className="mb-4 flex justify-center">
          <div className="glass inline-flex min-h-11 items-center space-x-3 rounded-full px-4 py-2">
              <Label htmlFor="horoscope-type" className={cn('text-sm font-semibold', !isLove && "text-[hsl(var(--gold-ink))]")}>General</Label>
              <Switch
                  id="horoscope-type"
                  checked={isLove}
                  onCheckedChange={setIsLove}
              />
              <Label htmlFor="horoscope-type" className={cn('inline-flex items-center gap-1 text-sm font-semibold', isLove && "text-[hsl(var(--gold-ink))]")}>
                <Heart className="h-4 w-4" aria-hidden="true" /> Love
              </Label>
          </div>
        </div>

        <Tabs defaultValue="Today" onValueChange={setSelectedPeriod} className="w-full">
          <div className="-mx-4 mb-4 overflow-x-auto px-4 [scrollbar-width:none] md:mx-0 md:px-0 [&::-webkit-scrollbar]:hidden">
            <TabsList className="inline-flex w-max min-w-full md:w-full">
              {periods.map(p => (
                <TabsTrigger key={p} value={p} className="flex-1 whitespace-nowrap px-4">{p}</TabsTrigger>
              ))}
            </TabsList>
          </div>

          <div className="m3-card min-h-[250px] p-5 md:p-8">
            <p className="eyebrow">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" /> {selectedPeriod} {isLove ? 'Love' : ''} Horoscope
            </p>
            <h2 className="mt-1 font-headline text-xl font-extrabold md:text-2xl">
              {signInfo.name}, {selectedPeriod.toLowerCase()}
            </h2>
            <div className="mt-4">
              {isPending ? (
                <div className="space-y-3" aria-busy="true">
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-11/12" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-4/6" />
                </div>
              ) : error ? (
                <p className="rounded-xl border border-destructive/30 bg-destructive/5 p-4 text-sm text-destructive">{error}</p>
              ) : (
                <p className="whitespace-pre-wrap text-base leading-relaxed text-foreground/85 md:text-[1.05rem] md:leading-8">{horoscope}</p>
              )}
            </div>
          </div>
        </Tabs>
      </div>
    </div>
  );
}
