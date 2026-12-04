import { getUserAction, getUserInteractionsAction } from '@/actions/auth';
import { redirect } from 'next/navigation';
import { Wallet, Star, History, Sparkles, Bot, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default async function ProfilePage() {
  const user = await getUserAction();
  if (!user) {
    redirect('/login');
  }

  const interactions = await getUserInteractionsAction();
  const initial = String(user.name || user.email || '?').trim().charAt(0).toUpperCase();

  return (
    <div className="min-h-screen bg-background">
      {/* Profile header */}
      <header className="relative isolate overflow-hidden">
        <div className="aurora" />
        <div className="container mx-auto max-w-5xl px-4 pb-6 pt-6 md:px-6 md:pb-10 md:pt-10">
          <div className="night relative isolate overflow-hidden rounded-[28px] p-6 md:p-10">
            <div className="aurora aurora-night" />
            <div className="stars" />
            <div className="flex flex-col items-center gap-6 text-center md:flex-row md:text-left">
              <span
                className="glow grid h-20 w-20 shrink-0 place-items-center rounded-full bg-gradient-to-br from-primary to-primary/60 font-headline text-4xl font-extrabold text-primary-foreground ring-4 ring-white/10 md:h-28 md:w-28 md:text-5xl"
                aria-hidden="true"
              >
                {initial}
              </span>

              <div className="min-w-0 flex-1">
                <p className="eyebrow justify-center !text-primary md:justify-start">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" /> My profile
                </p>
                <h1 className="mt-1 break-words font-headline text-[1.85rem] font-extrabold leading-tight tracking-tight md:text-4xl">
                  {user.name}
                </h1>
                <p className="mt-1 break-all text-base text-white/70">{user.email}</p>

                <div className="mt-5 flex flex-wrap justify-center gap-3 md:justify-start">
                  <div className="glass-night flex min-h-11 items-center gap-2.5 rounded-full px-4 py-2">
                    <Wallet className="h-5 w-5 text-primary" aria-hidden="true" />
                    <span className="text-base font-semibold">₹{user.walletBalance || 0}</span>
                  </div>
                  <div className="glass-night flex min-h-11 items-center gap-2.5 rounded-full px-4 py-2">
                    <Star className="h-5 w-5 text-primary" aria-hidden="true" />
                    <span className="text-base font-semibold">{user.karmaPoints || 0} Karma</span>
                  </div>
                </div>
              </div>

              <Link href="/wallet" className="w-full md:w-auto">
                <Button size="lg" className="w-full md:w-auto">
                  <Plus className="h-5 w-5" aria-hidden="true" /> Add Funds
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Interaction history */}
      <div className="container mx-auto max-w-5xl px-4 pb-12 md:px-6 md:pb-20">
        <div className="mb-5 flex items-center gap-3 md:mb-8">
          <span className="icon-tile h-11 w-11">
            <History className="h-6 w-6" aria-hidden="true" />
          </span>
          <h2 className="font-headline text-2xl font-extrabold tracking-tight md:text-3xl">
            Your Cosmic <span className="text-gold">Journey</span>
          </h2>
        </div>

        {interactions.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed p-8 text-center md:p-12">
            <span className="icon-tile mb-4 h-14 w-14">
              <Sparkles className="h-7 w-7" aria-hidden="true" />
            </span>
            <h3 className="font-headline text-xl font-bold">No interactions yet</h3>
            <p className="mb-6 mt-2 max-w-md text-base text-muted-foreground">
              You haven't consulted the stars or our AI tools yet. Start your journey of self-discovery today!
            </p>
            <Link href="/tools">
              <Button size="lg">Explore Tools</Button>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6">
            {interactions.map((interaction: any) => (
              <article key={interaction._id} className="m3-card flex min-w-0 flex-col overflow-hidden">
                <div className="flex items-start gap-3 border-b p-4 md:p-5">
                  <span className="icon-tile h-10 w-10 shrink-0">
                    <Bot className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="truncate font-headline text-lg font-bold capitalize">
                      {interaction.toolName.replace(/-/g, ' ')}
                    </h3>
                    <p className="mt-0.5 text-sm text-muted-foreground">
                      {new Date(interaction.createdAt).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </p>
                  </div>
                </div>
                <div className="p-4 md:p-5">
                  <div className="max-h-64 overflow-y-auto whitespace-pre-wrap break-words rounded-xl bg-[hsl(var(--gold-soft))]/40 p-4 text-sm leading-relaxed text-foreground/85">
                    {(() => {
                       try {
                         const parsed = JSON.parse(interaction.response);
                         if (typeof parsed === 'string') return parsed;
                         if (parsed.markdown) return parsed.markdown;
                         if (parsed.traits) return `Traits:\n${parsed.traits.join('\n')}\n\nCareer:\n${parsed.career || ''}`;
                         return JSON.stringify(parsed, null, 2);
                       } catch (e) {
                         return interaction.response;
                       }
                    })()}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
