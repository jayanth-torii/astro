import type * as React from 'react';
import type { LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';
import { PageHero } from '@/components/celestial/page-hero';

const WIDTH = {
  md: 'max-w-md',
  xl: 'max-w-xl',
  '2xl': 'max-w-2xl',
  '4xl': 'max-w-4xl',
} as const;

/**
 * Shared frame for every /tools/* page: aurora hero (icon, title, subtitle, Back),
 * then the tool's form on a frosted card. Change tool page styling here, once.
 */
export function ToolShell({
  icon,
  title,
  highlight,
  description,
  width = '2xl',
  children,
}: {
  icon: LucideIcon;
  title: string;
  highlight?: string;
  description: React.ReactNode;
  width?: keyof typeof WIDTH;
  children: React.ReactNode;
}) {
  return (
    <div className="pb-12 md:pb-20">
      <PageHero icon={icon} eyebrow="Free astrology tool" title={title} highlight={highlight} subtitle={description} back="/tools" />
      <div className="container mx-auto px-4 md:px-6">
        <div className={cn('glass rise mx-auto rounded-[28px] p-4 sm:p-6 md:p-8', WIDTH[width])} style={{ '--rise-delay': '200ms' } as React.CSSProperties}>
          {children}
        </div>
        <p className={cn('mx-auto mt-4 px-2 text-center text-xs text-muted-foreground', WIDTH[width])}>
          Readings cover both favourable and challenging influences. They are guidance, not professional advice.
        </p>
      </div>
    </div>
  );
}
