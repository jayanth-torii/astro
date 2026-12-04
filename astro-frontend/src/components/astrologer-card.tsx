'use client';

import type { Astrologer } from '@/lib/types';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Star, MessageCircle, Briefcase } from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

interface AstrologerCardProps {
  astrologer: Astrologer;
}

const statusStyles = {
  online: { dot: 'bg-emerald-500', label: 'text-emerald-700' },
  busy: { dot: 'bg-red-500', label: 'text-red-700' },
  away: { dot: 'bg-amber-400', label: 'text-amber-800' },
} as const;

export function AstrologerCard({ astrologer }: AstrologerCardProps) {
  const status = statusStyles[astrologer.status] ?? statusStyles.away;
  const shownSkills = astrologer.skills.slice(0, 2);
  const extraSkills = astrologer.skills.length - shownSkills.length;

  return (
    <div className="m3-card flex h-full flex-col p-4 transition-transform duration-300 md:p-5 md:hover:-translate-y-1">
      <div className="flex items-start gap-4">
        <div className="relative shrink-0">
          <Avatar className="h-16 w-16 ring-2 ring-primary ring-offset-2 ring-offset-card">
            <AvatarImage
              src={astrologer.avatar}
              alt={astrologer.name}
              data-ai-hint="astrologer portrait"
            />
            <AvatarFallback className="bg-[hsl(var(--gold-soft))] font-bold text-[hsl(var(--gold-ink))]">
              {astrologer.name.charAt(0)}
            </AvatarFallback>
          </Avatar>
          <span
            className={cn(
              'absolute bottom-0 right-0 h-4 w-4 rounded-full border-2 border-card',
              status.dot
            )}
            aria-hidden="true"
          />
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="truncate font-headline text-lg font-extrabold leading-tight">{astrologer.name}</h3>
          <p className={cn('mt-0.5 text-xs font-semibold capitalize', status.label)}>
            {astrologer.status}
          </p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {shownSkills.map((skill) => (
              <span
                key={skill}
                className="max-w-full truncate rounded-full bg-[hsl(var(--gold-soft))] px-2.5 py-0.5 text-xs font-semibold text-[hsl(var(--gold-ink))]"
              >
                {skill}
              </span>
            ))}
            {extraSkills > 0 && (
              <span className="rounded-full border px-2.5 py-0.5 text-xs font-semibold text-muted-foreground">
                +{extraSkills}
              </span>
            )}
          </div>
        </div>
      </div>

      {astrologer.bio && (
        <p className="mt-4 line-clamp-2 text-sm leading-relaxed text-muted-foreground">{astrologer.bio}</p>
      )}

      <div className="mt-4 flex flex-wrap items-center justify-between gap-x-3 gap-y-2 border-t pt-4 text-sm">
        <span className="inline-flex items-center gap-1 font-semibold">
          <Star className="h-4 w-4 fill-primary text-primary" aria-hidden="true" />
          {astrologer.rating}
          <span className="font-normal text-muted-foreground">({astrologer.reviews} Reviews)</span>
        </span>
        <span className="inline-flex items-center gap-1 text-muted-foreground">
          <Briefcase className="h-4 w-4" aria-hidden="true" />
          {astrologer.experience} yrs exp.
        </span>
      </div>

      <div className="mt-auto pt-4">
        <div className="mb-3 flex items-baseline gap-1">
          <span className="font-headline text-xl font-extrabold text-[hsl(var(--gold-ink))]">₹{astrologer.price}</span>
          <span className="text-xs text-muted-foreground">/min</span>
        </div>
        <Link href={`/chat/${astrologer.id}`} passHref className="block">
          <Button className="w-full">
            <MessageCircle className="mr-2 h-4 w-4" />
            Chat
          </Button>
        </Link>
      </div>
    </div>
  );
}
