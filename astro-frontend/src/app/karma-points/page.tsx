import { PageHero } from '@/components/celestial/page-hero';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { getUserAction } from '@/actions/auth';
import { getKarmaTransactionsForUser } from '@/lib/queries';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import {
  Gem,
  Gift,
  LogIn,
  MessageCircle,
  ShoppingBag,
  UserPlus,
} from 'lucide-react';

const earningMethods = [
  { icon: LogIn, text: 'Daily Login', points: 5 },
  { icon: UserPlus, text: 'Refer a Friend', points: 50 },
  { icon: MessageCircle, text: 'First Chat with Astrologer', points: 20 },
  { icon: ShoppingBag, text: 'First AstroShop Purchase', points: 20 },
];

const rewards = [
  { points: 500, description: '₹100 off on next consultation' },
  { points: 1000, description: '5 free chat minutes' },
  { points: 2500, description: '10% off on AstroShop products' },
  { points: 5000, description: 'Free detailed Kundli report' },
];

export const dynamic = 'force-dynamic';

export default async function KarmaPointsPage() {
  const user = await getUserAction();
  if (!user) {
    redirect('/login?redirect=/karma-points');
  }

  const token = (await cookies()).get('token')?.value;
  const karmaTransactions = await getKarmaTransactionsForUser(token ?? '');
  const currentBalance = karmaTransactions.reduce((acc, t) => {
    return t.type === 'earned' ? acc + t.points : acc - t.points;
  }, 0);

  return (
    <div>
      <PageHero
        eyebrow="Rewards"
        title="Karma"
        highlight="Points"
        subtitle="Get rewarded for your engagement on our platform."
        icon={Gem}
      />

      <div className="container mx-auto px-4 pb-12 md:px-6 md:pb-20">
        <div className="mx-auto max-w-4xl space-y-6 md:space-y-8">
          {/* Balance hero */}
          <section className="night relative isolate overflow-hidden rounded-[28px] p-6 text-center md:p-10">
            <div className="aurora aurora-night" />
            <div className="stars" />
            <p className="text-sm font-semibold uppercase tracking-wider text-white/70">
              Your Current Balance
            </p>
            <div className="mt-2 flex items-center justify-center gap-3">
              <Gem className="h-9 w-9 text-primary md:h-11 md:w-11" aria-hidden="true" />
              <p className="font-headline text-6xl font-extrabold leading-none text-gold md:text-7xl">{currentBalance}</p>
            </div>
            <p className="mt-2 text-sm text-white/60">karma points</p>
          </section>

          <section>
            <h2 className="mb-3 font-headline text-xl font-bold md:mb-4 md:text-2xl">How to Earn Points</h2>
            <ul className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
              {earningMethods.map((method, index) => (
                <li key={index} className="m3-card flex min-w-0 flex-col gap-3 p-4">
                  <span className="icon-tile h-11 w-11">
                    <method.icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="text-sm font-semibold leading-snug">{method.text}</span>
                  <span className="mt-auto font-headline text-xl font-extrabold text-[hsl(var(--gold-ink))]">
                    +{method.points}
                  </span>
                </li>
              ))}
            </ul>
          </section>

          <section className="m3-card p-4 md:p-6">
            <h2 className="flex items-center gap-2 font-headline text-xl font-bold md:text-2xl">
              <Gift className="h-6 w-6 text-primary" aria-hidden="true" /> Redeem Your Points
            </h2>
            <ul className="mt-4 grid gap-3 md:grid-cols-2">
              {rewards.map((reward, index) => (
                <li key={index} className="flex items-center justify-between gap-3 rounded-2xl bg-[hsl(var(--gold-soft))]/40 p-4">
                  <span className="min-w-0 text-sm font-medium">{reward.description}</span>
                  <div className="flex shrink-0 items-center gap-1 font-bold text-[hsl(var(--gold-ink))]">
                    <Gem className="h-4 w-4" aria-hidden="true" />
                    <span>{reward.points}</span>
                  </div>
                </li>
              ))}
            </ul>
          </section>

          <section className="m3-card p-4 md:p-6">
            <h2 className="font-headline text-xl font-bold md:text-2xl">Transaction History</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Keep track of all your points earned and spent.
            </p>

            {karmaTransactions.length === 0 ? (
              <div className="mt-4 flex flex-col items-center rounded-2xl border border-dashed p-8 text-center">
                <span className="icon-tile mb-3 h-11 w-11">
                  <Gem className="h-5 w-5" aria-hidden="true" />
                </span>
                <p className="text-sm text-muted-foreground">No karma transactions yet.</p>
              </div>
            ) : (
              <>
                {/* Phones: stacked cards */}
                <ul className="mt-4 space-y-3 md:hidden">
                  {karmaTransactions.map((t) => (
                    <li key={t.id} className="flex items-center justify-between gap-3 rounded-2xl border p-4">
                      <div className="min-w-0">
                        <p className="break-words text-sm font-semibold">{t.description}</p>
                        <p className="mt-0.5 text-xs text-muted-foreground">{t.date}</p>
                      </div>
                      <span
                        className={`shrink-0 text-base font-bold ${
                          t.type === 'earned'
                            ? 'text-emerald-700'
                            : 'text-red-600'
                        }`}
                      >
                        {t.type === 'earned' ? '+' : '-'}{t.points}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* md+: table */}
                <Table className="mt-4 hidden md:table">
                  <TableHeader>
                    <TableRow>
                      <TableHead>Date</TableHead>
                      <TableHead>Description</TableHead>
                      <TableHead className="text-right">Points</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {karmaTransactions.map((t) => (
                      <TableRow key={t.id}>
                        <TableCell className="text-muted-foreground">{t.date}</TableCell>
                        <TableCell className="font-medium">{t.description}</TableCell>
                        <TableCell
                          className={`text-right font-bold ${
                            t.type === 'earned'
                              ? 'text-emerald-700'
                              : 'text-red-600'
                          }`}
                        >
                          {t.type === 'earned' ? '+' : '-'}{t.points}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
