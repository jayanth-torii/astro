import { getLiveSessions } from '@/lib/queries';
import { LiveSessionCard } from '@/components/live-session-card';
import { CalendarClock, Radio } from 'lucide-react';
import { PageHero } from '@/components/celestial/page-hero';

export const dynamic = 'force-dynamic';

export default async function LiveSessionsPage() {
  const liveSessions = await getLiveSessions();
  const liveNowSessions = liveSessions.filter(s => s.status === 'live');
  const upcomingSessions = liveSessions.filter(s => s.status === 'upcoming');

  return (
    <div>
      <PageHero
        eyebrow="Live sessions"
        title="Live Astrologer"
        highlight="Sessions"
        subtitle="Join our expert astrologers live to ask questions and get insights."
        icon={Radio}
      />

      <div className="container mx-auto px-4 pb-12 md:px-6 md:pb-20">
        {liveNowSessions.length > 0 && (
          <section className="mb-10 md:mb-14">
            <h2 className="mb-4 flex items-center gap-2.5 font-headline text-2xl font-extrabold md:mb-6 md:text-3xl">
              <span className="relative flex h-3 w-3" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-500 opacity-75" />
                <span className="relative inline-flex h-3 w-3 rounded-full bg-red-600" />
              </span>
              Live Now
            </h2>
            <div className="grid grid-cols-1 gap-4 md:gap-6 lg:grid-cols-2">
              {liveNowSessions.map((session) => (
                <LiveSessionCard key={session.id} session={session} />
              ))}
            </div>
          </section>
        )}

        {upcomingSessions.length > 0 && (
          <section>
            <h2 className="mb-4 flex items-center gap-2.5 font-headline text-2xl font-extrabold md:mb-6 md:text-3xl">
              <CalendarClock className="h-6 w-6 text-primary" aria-hidden="true" />
              Upcoming Sessions
            </h2>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6 lg:grid-cols-3">
              {upcomingSessions.map((session) => (
                <LiveSessionCard key={session.id} session={session} />
              ))}
            </div>
          </section>
        )}

        {liveNowSessions.length === 0 && upcomingSessions.length === 0 && (
          <div className="flex flex-col items-center rounded-2xl border border-dashed p-8 text-center">
            <span className="icon-tile mb-3 h-11 w-11">
              <Radio className="h-6 w-6" aria-hidden="true" />
            </span>
            <p className="font-semibold">No live or upcoming sessions right now.</p>
            <p className="text-sm text-muted-foreground">Please check back later.</p>
          </div>
        )}
      </div>
    </div>
  );
}
