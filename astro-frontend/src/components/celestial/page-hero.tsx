import type * as React from 'react';
import type { LucideIcon } from 'lucide-react';
import { Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';
import { BackButton } from '@/components/celestial/back-button';

type PageHeroProps = {
  /** Small uppercase label above the title. */
  eyebrow?: string;
  /** Title text; the `highlight` part (if any) is rendered in gold after it. */
  title: string;
  highlight?: string;
  subtitle?: React.ReactNode;
  icon?: LucideIcon;
  /** Show a Back pill (use on detail / tool pages). */
  back?: boolean | string;
  align?: 'center' | 'left';
  /** Extra content under the subtitle (filters, CTA...). */
  children?: React.ReactNode;
  className?: string;
  /** Use h2 when the page already has an h1. */
  as?: 'h1' | 'h2';
};

/**
 * Celestial page header: aurora field, gold eyebrow, display title with a gold highlight.
 * Above-the-fold entrance uses CSS `.rise`, so it paints on the first frame (no JS).
 */
export function PageHero({
  eyebrow,
  title,
  highlight,
  subtitle,
  icon: Icon,
  back,
  align = 'center',
  children,
  className,
  as: Heading = 'h1',
}: PageHeroProps) {
  const center = align === 'center';
  return (
    <header className={cn('relative isolate overflow-hidden', className)}>
      <div className="aurora" />
      <div className="container mx-auto px-4 pb-6 pt-4 md:px-6 md:pb-10 md:pt-8">
        {back && <BackButton fallback={typeof back === 'string' ? back : '/'} className="-ml-3 mb-2" />}
        <div className={cn('max-w-3xl', center ? 'mx-auto text-center' : '', !back && 'pt-6 md:pt-8')}>
          {Icon && (
            <span className={cn('icon-tile rise glow mb-4 h-14 w-14 md:h-16 md:w-16', center && 'mx-auto')}>
              <Icon className="h-7 w-7 md:h-8 md:w-8" aria-hidden="true" />
            </span>
          )}
          {eyebrow && (
            <p className={cn('eyebrow rise', center && 'justify-center')} style={{ '--rise-delay': '40ms' } as React.CSSProperties}>
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" /> {eyebrow}
            </p>
          )}
          <Heading
            className="rise mt-2 font-headline text-[1.85rem] font-extrabold leading-tight tracking-tight md:text-5xl"
            style={{ '--rise-delay': '80ms' } as React.CSSProperties}
          >
            {title}
            {highlight && (
              <>
                {' '}
                <span className="text-gold">{highlight}</span>
              </>
            )}
          </Heading>
          {subtitle && (
            <p
              className={cn('rise mt-3 text-base text-muted-foreground md:text-lg', center && 'mx-auto max-w-2xl')}
              style={{ '--rise-delay': '120ms' } as React.CSSProperties}
            >
              {subtitle}
            </p>
          )}
          {children && (
            <div className="rise mt-5" style={{ '--rise-delay': '160ms' } as React.CSSProperties}>
              {children}
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
