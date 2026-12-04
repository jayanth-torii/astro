'use client';

import { Suspense, useActionState } from 'react';
import { registerAction } from '@/actions/auth';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { useEffect } from 'react';
import { CalendarDays, MessageCircle, ScrollText, Sparkles } from 'lucide-react';

const initialState = { message: '', error: false, success: false };

const BENEFITS = [
  { icon: ScrollText, text: 'Free Kundli and astrology calculators' },
  { icon: MessageCircle, text: 'Talk to expert astrologers' },
  { icon: CalendarDays, text: 'Honest daily horoscopes' },
];

function AuthBrandPanel() {
  return (
    <>
      {/* Phones: compact night header strip */}
      <div className="night relative isolate overflow-hidden px-4 py-4 md:hidden">
        <div className="aurora aurora-night" />
        <div className="stars" />
        {/* The header above already shows the logo, so phones get the benefits instead. */}
        <ul className="flex flex-wrap gap-2">
          {BENEFITS.map(({ icon: Icon, text }) => (
            <li key={text} className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 text-xs font-semibold text-white/85">
              <Icon className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
              {text}
            </li>
          ))}
        </ul>
      </div>

      {/* md+: full aurora brand panel */}
      <aside className="night relative isolate hidden overflow-hidden md:flex md:flex-col md:justify-center md:p-12 lg:p-16">
        <div className="aurora aurora-night" />
        <div className="stars" />
        <div className="max-w-md">
          <span className="glow grid h-16 w-16 place-items-center rounded-full bg-gradient-to-br from-primary/30 to-primary/5 ring-1 ring-primary/40">
            <img src="/logo.svg" alt="" className="h-10 w-10 object-contain" />
          </span>
          <p className="eyebrow mt-6 !text-primary">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" /> Vedic astrology
          </p>
          <p className="mt-2 font-headline text-4xl font-extrabold leading-tight tracking-tight lg:text-5xl">
            <span className="text-gold">Jyothishya</span> <span className="text-white/90">Loka</span>
          </p>
          <ul className="mt-8 space-y-4">
            {BENEFITS.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-3 text-base text-white/85">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white/10 ring-1 ring-white/15">
                  <Icon className="h-5 w-5 text-primary" aria-hidden="true" />
                </span>
                {text}
              </li>
            ))}
          </ul>
        </div>
      </aside>
    </>
  );
}

function RegisterForm() {
  const [state, formAction, isPending] = useActionState(registerAction as any, initialState);
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectUrl = searchParams.get('redirect') || '/';

  useEffect(() => {
    if (state?.success) {
      router.push(redirectUrl);
      router.refresh();
    }
  }, [state, router, redirectUrl]);

  return (
    <div className="grid md:min-h-[calc(100dvh-4rem)] md:grid-cols-2">
      <AuthBrandPanel />
      <div className="flex items-start justify-center px-4 py-6 md:items-center md:px-8 md:py-12">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="font-headline text-2xl font-extrabold tracking-tight md:text-3xl">Create an Account</CardTitle>
          <CardDescription>Join Jyothishya Loka to track your cosmic journey</CardDescription>
        </CardHeader>
        <CardContent>
          <form action={formAction} className="space-y-4">
            <div className="space-y-2">
              <Label className="text-sm font-semibold" htmlFor="name">Full Name</Label>
              <Input id="name" name="name" type="text" required />
            </div>
            <div className="space-y-2">
              <Label className="text-sm font-semibold" htmlFor="email">Email</Label>
              <Input id="email" name="email" type="email" required />
            </div>
            <div className="space-y-2">
              <Label className="text-sm font-semibold" htmlFor="password">Password</Label>
              <Input id="password" name="password" type="password" required minLength={6} />
            </div>

            {state?.message && !state.success && (
              <p role="alert" className="rounded-xl border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm font-medium text-destructive">{state.message}</p>
            )}

            <Button type="submit" size="lg" className="w-full" disabled={isPending}>
              {isPending ? 'Creating Account...' : 'Register'}
            </Button>
          </form>

          <div className="mt-5 text-center text-sm text-muted-foreground">
            Already have an account?{' '}
            <Link href={`/login${redirectUrl !== '/' ? `?redirect=${encodeURIComponent(redirectUrl)}` : ''}`} className="inline-flex min-h-11 items-center font-semibold text-[hsl(var(--gold-ink))] hover:underline">
              Login here
            </Link>
          </div>
        </CardContent>
      </Card>
      </div>
    </div>
  );
}

export default function RegisterPage() {
  return (
    <Suspense fallback={<div className="container max-w-md mx-auto py-20 px-4" />}>
      <RegisterForm />
    </Suspense>
  );
}
