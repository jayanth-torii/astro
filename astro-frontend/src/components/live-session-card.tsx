
'use client';

import type { LiveSession } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import Image from 'next/image';
import { Video, Bell, Radio } from 'lucide-react';
import { formatDistanceToNow, parseISO } from 'date-fns';
import { useToast } from '@/hooks/use-toast';
import { useState, useEffect } from 'react';

interface LiveSessionCardProps {
  session: LiveSession;
}

export function LiveSessionCard({ session }: LiveSessionCardProps) {
    const { toast } = useToast();
    const isLive = session.status === 'live';
    const [relativeTime, setRelativeTime] = useState('');

    useEffect(() => {
        if (!isLive) {
            const startTime = parseISO(session.startTime);
            setRelativeTime(formatDistanceToNow(startTime, { addSuffix: false }));
        }
    }, [isLive, session.startTime]);
    
    const handleSetReminder = () => {
        toast({
            title: 'Reminder Set!',
            description: `We'll notify you when "${session.title}" starts.`,
        });
    };

    return (
        <div className="m3-card group flex h-full flex-col p-3 transition-transform duration-300 md:hover:-translate-y-1">
            <div className="relative overflow-hidden rounded-xl">
                <Image
                    src={session.image}
                    alt={session.title}
                    width={1200}
                    height={isLive ? 675 : 400}
                    className="h-48 w-full object-cover transition-transform duration-500 group-hover:scale-105 md:h-60"
                    data-ai-hint="astrology session"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[hsl(var(--night))]/90 via-[hsl(var(--night))]/30 to-transparent" />
                {isLive && (
                    <div className="absolute left-3 top-3 flex items-center gap-2 rounded-full bg-red-600 px-3 py-1 text-xs font-bold tracking-wider text-white shadow-lg">
                        <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-75" />
                            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-white" />
                        </span>
                        <Radio className="h-3.5 w-3.5" aria-hidden="true" />
                        LIVE
                    </div>
                )}
                <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                    <h3 className="font-headline text-lg font-extrabold leading-snug md:text-xl">{session.title}</h3>
                </div>
            </div>
            <div className="flex flex-1 flex-col px-1 pb-1 pt-4">
                <div className="flex min-w-0 items-center gap-3">
                    <Avatar className="h-11 w-11 shrink-0 ring-2 ring-primary ring-offset-2 ring-offset-card">
                        <AvatarImage src={session.astrologer.avatar} alt={session.astrologer.name} />
                        <AvatarFallback>{session.astrologer.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div className="min-w-0">
                        <p className="truncate font-semibold">{session.astrologer.name}</p>
                        <p className="truncate text-xs text-muted-foreground">{session.astrologer.skills.join(', ')}</p>
                    </div>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{session.description}</p>
                {!isLive && (
                    <p className="mt-3 inline-flex w-fit rounded-full bg-[hsl(var(--gold-soft))] px-3 py-1 text-xs font-semibold text-[hsl(var(--gold-ink))]">
                        Starting in {relativeTime || '...'}
                    </p>
                )}
                <div className="mt-auto pt-4">
                    {isLive ? (
                        <Button className="w-full">
                            <Video className="mr-2" />
                            Join Now
                        </Button>
                    ) : (
                        <Button variant="outline" className="w-full" onClick={handleSetReminder}>
                            <Bell className="mr-2" />
                            Set Reminder
                        </Button>
                    )}
                </div>
            </div>
        </div>
    );
}
