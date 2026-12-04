'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { useEffect, useRef } from 'react';

import { Button } from '@/components/ui/button';
import { PageHero } from '@/components/celestial/page-hero';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { Gift, Copy, Send, Loader2 } from 'lucide-react';
import { SITE } from '@/lib/seo';
import { FormState, sendInviteAction } from './actions';


const referralCode = 'COSMIC123';
const referralLink = `${SITE.url}/register?ref=${referralCode}`;

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Sending...
        </>
      ) : (
        <>
          <Send className="mr-2 h-4 w-4" /> Send Invite
        </>
      )}
    </Button>
  );
}

const initialState: FormState = {
  message: '',
};

export default function ReferralPage() {
  const { toast } = useToast();
  const [state, formAction] = useFormState(sendInviteAction, initialState);
  const formRef = useRef<HTMLFormElement>(null);

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({
      title: 'Copied to clipboard!',
      description: text,
    });
  };

  useEffect(() => {
    if (state.message) {
      toast({
        title: state.success ? 'Success!' : 'Oops!',
        description: state.message,
        variant: state.success ? 'default' : 'destructive',
      });
    }
    if (state.success) {
      formRef.current?.reset();
    }
  }, [state, toast]);

  return (
    <div>
      <PageHero
        eyebrow="Refer & earn"
        title="Invite Friends,"
        highlight="Earn Rewards"
        subtitle="Share the wisdom of the stars and get rewarded for every friend who joins."
        icon={Gift}
      />

      <div className="container mx-auto px-4 pb-12 md:px-6 md:pb-20">
        <div className="mx-auto max-w-3xl space-y-6 md:space-y-8">
          {/* Referral code ticket */}
          <section className="night relative isolate overflow-hidden rounded-[28px] p-6 text-center md:p-10">
            <div className="aurora aurora-night" />
            <div className="stars" />
            <p className="text-sm font-semibold uppercase tracking-wider text-white/70">Your referral code</p>
            <div className="mx-auto mt-3 flex max-w-sm items-center justify-between gap-3 rounded-2xl border-2 border-dashed border-primary/70 bg-white/5 py-2 pl-5 pr-2">
              <span className="min-w-0 truncate font-headline text-3xl font-extrabold tracking-[0.15em] text-gold md:text-4xl">
                {referralCode}
              </span>
              <Button
                type="button"
                size="icon"
                onClick={() => copyToClipboard(referralCode)}
                className="h-11 w-11 shrink-0"
                aria-label="Copy referral code"
              >
                <Copy className="h-5 w-5" />
              </Button>
            </div>
            <p className="mx-auto mt-4 max-w-md text-sm text-white/70">
              Your friends get a discount, and you get credits in your wallet!
            </p>
          </section>

          <section className="m3-card p-4 md:p-6">
            <h2 className="font-headline text-xl font-bold md:text-2xl">Your Referral Link</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Share this link with your friends. They get a discount, and you
              get credits in your wallet!
            </p>
            <div className="mt-4 flex flex-col gap-2 sm:flex-row">
              <Input value={referralLink} readOnly className="min-w-0 flex-grow" aria-label="Referral link" />
              <Button onClick={() => copyToClipboard(referralLink)}>
                <Copy className="mr-2 h-4 w-4" /> Copy Link
              </Button>
            </div>
          </section>

          <section className="m3-card p-4 md:p-6">
            <h2 className="font-headline text-xl font-bold md:text-2xl">Share via Email</h2>
            <form ref={formRef} action={formAction} className="mt-4 flex flex-col gap-2 sm:flex-row">
              <Input
                name="email"
                type="email"
                placeholder="Enter friend's email"
                className="min-w-0 flex-grow"
                aria-label="Friend's email"
                required
              />
              <input type="hidden" name="referralLink" value={referralLink} />
              <SubmitButton />
            </form>
          </section>

          <section>
            <h2 className="text-center font-headline text-2xl font-extrabold tracking-tight md:text-3xl">
              How it <span className="text-gold">Works</span>
            </h2>
            <ol className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-3 md:gap-6">
              {[
                { title: 'Share your link', text: 'Send your unique referral link to your friends via social media or email.' },
                { title: 'Friend signs up', text: 'Your friend signs up on Jyothishya Loka using your referral link.' },
                { title: 'You get rewarded', text: 'Once they complete their first consultation, you receive bonus credits in your wallet.' },
              ].map((step, i) => (
                <li key={step.title} className="m3-card flex gap-4 p-4 md:flex-col md:p-6">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[hsl(var(--gold-soft))] font-headline text-lg font-extrabold text-[hsl(var(--gold-ink))]">
                    {i + 1}
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-headline text-base font-bold">{step.title}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>
        </div>
      </div>
    </div>
  );
}
