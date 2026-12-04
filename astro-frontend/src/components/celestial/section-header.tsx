import type * as React from 'react';
import { Sparkles } from 'lucide-react';

/** Section title block: gold eyebrow, display heading, optional subtitle. */
export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = 'center',
}: {
  eyebrow: string;
  title: React.ReactNode;
  subtitle?: string;
  align?: 'center' | 'left';
}) {
  return (
    <div className={align === 'center' ? 'mx-auto mb-8 max-w-2xl text-center md:mb-12' : 'mb-6 md:mb-8'}>
      <p className={align === 'center' ? 'eyebrow justify-center' : 'eyebrow'}>
        <Sparkles className="h-3.5 w-3.5" aria-hidden="true" /> {eyebrow}
      </p>
      <h2 className="mt-2 font-headline text-[1.7rem] font-extrabold leading-tight tracking-tight md:text-4xl">{title}</h2>
      {subtitle && <p className="mt-3 text-base text-muted-foreground md:text-lg">{subtitle}</p>}
    </div>
  );
}
