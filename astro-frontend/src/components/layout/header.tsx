'use client';

import Link from 'next/link';
import { useState, useEffect, useCallback } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import {
  Menu,
  Home,
  MessageCircle,
  Radio,
  ShoppingBag,
  Calculator,
  Sparkles,
  Wallet,
  Gift,
  User,
  LogOut,
  LogIn,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { cn } from '@/lib/utils';
import { CartIcon } from '@/components/cart-icon';
import { getUserAction, logoutAction } from '@/actions/auth';
import { useBackClose } from '@/hooks/use-back-close';
import { SITE } from '@/lib/seo';

const navLinks = [
  { href: '/', label: 'Home', icon: Home },
  { href: '/horoscope', label: 'Horoscope', icon: Sparkles },
  { href: '/astrologers', label: 'Talk to Astrologer', icon: MessageCircle },
  { href: '/live-sessions', label: 'Live Sessions', icon: Radio },
  { href: '/astro-shop', label: 'Astro Shop', icon: ShoppingBag },
  { href: '/tools', label: 'Calculators', icon: Calculator },
];

const accountLinks = [
  { href: '/profile', label: 'My Profile', icon: User },
  { href: '/wallet', label: 'Wallet', icon: Wallet },
  { href: '/karma-points', label: 'Karma Points', icon: Sparkles },
  { href: '/referral', label: 'Refer & Earn', icon: Gift },
];

const isActive = (pathname: string, href: string) =>
  href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`);

function Brand({ className }: { className?: string }) {
  return (
    <Link href="/" className={cn('flex min-h-11 items-center gap-2.5', className)} aria-label={`${SITE.name} home`}>
      <span className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-primary/30 to-primary/5 ring-1 ring-primary/40">
        <img src="/logo.svg" alt="" className="h-6 w-6 object-contain" />
      </span>
      <span className="font-headline text-[1.05rem] font-extrabold leading-none tracking-tight">
        <span className="text-gold">Jyothishya</span> <span className="text-white/90">Loka</span>
      </span>
    </Link>
  );
}

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const [isSheetOpen, setSheetOpen] = useState(false);
  const [user, setUser] = useState<any>(null);

  const closeSheet = useCallback(() => setSheetOpen(false), []);
  useBackClose(isSheetOpen, closeSheet);

  useEffect(() => {
    getUserAction().then((data) => setUser(data));
  }, [pathname]);

  const handleLogout = async () => {
    await logoutAction();
    setUser(null);
    setSheetOpen(false);
    router.push('/');
    router.refresh();
  };

  return (
    <header className="glass-night night sticky top-0 z-50 w-full border-b border-white/10">
      <div className="container flex h-16 max-w-screen-2xl items-center gap-3 safe-x md:px-6">
        <Brand className="mr-2 shrink-0" />

        {/* Desktop navigation: tonal pill marks the current page. */}
        <nav aria-label="Main" className="hidden flex-1 items-center gap-1 lg:flex">
          {navLinks.map((link) => {
            const active = isActive(pathname, link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'state-layer rounded-full px-3.5 py-2 text-sm font-semibold transition-colors',
                  active ? 'bg-primary/15 text-primary' : 'text-white/75 hover:text-white'
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="ml-auto flex items-center gap-1.5">
          <CartIcon />
          {user ? (
            <div className="hidden items-center gap-2 md:flex">
              <Link
                href="/profile"
                className="state-layer flex min-h-10 items-center gap-2 rounded-full px-3 text-sm font-semibold text-white/85 hover:text-white"
              >
                <span className="grid h-7 w-7 place-items-center rounded-full bg-primary text-xs font-extrabold text-primary-foreground">
                  {String(user.name || '?').charAt(0).toUpperCase()}
                </span>
                {String(user.name || '').split(' ')[0]}
              </Link>
              <Button variant="ghost" size="sm" onClick={handleLogout} className="text-white/80 hover:bg-white/10 hover:text-white">
                Logout
              </Button>
            </div>
          ) : (
            <Link href="/login" className="hidden sm:block">
              <Button size="sm">Login</Button>
            </Link>
          )}

          {/* Phone + tablet: M3 modal navigation drawer. */}
          <Sheet open={isSheetOpen} onOpenChange={setSheetOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="text-white hover:bg-white/10 hover:text-white lg:hidden" aria-label="Open menu">
                <Menu className="!h-6 !w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="flex w-[min(86vw,360px)] flex-col gap-0 [&>*]:shrink-0 [&>button:last-child]:text-white [&>button:last-child]:opacity-90 [&>button:last-child]:data-[state=open]:bg-white/10 overflow-y-auto overscroll-contain rounded-l-[28px] border-none p-0 pb-[env(safe-area-inset-bottom)]"
            >
              <div className="night relative isolate overflow-hidden px-5 pb-5 pt-6">
                <div className="aurora aurora-night" />
                <div className="stars" />
                <SheetTitle className="sr-only">Menu</SheetTitle>
                <Brand />
                <p className="mt-3 text-sm text-white/70">
                  {user ? `Namaste, ${String(user.name || '').split(' ')[0]}` : 'Vedic astrology, Kundli & daily horoscopes'}
                </p>
              </div>

              <nav aria-label="Menu" className="flex flex-col gap-1 px-3 py-3">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={closeSheet}
                    aria-current={isActive(pathname, link.href) ? 'page' : undefined}
                    className="m-drawer-item state-layer"
                  >
                    <link.icon aria-hidden="true" />
                    {link.label}
                  </Link>
                ))}
              </nav>

              <div className="mx-6 h-px bg-border" />

              <nav aria-label="Account" className="flex flex-col gap-1 px-3 py-3">
                <p className="px-4 pb-1 pt-2 text-xs font-bold uppercase tracking-[0.14em] text-muted-foreground">Account</p>
                {accountLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={closeSheet}
                    aria-current={isActive(pathname, link.href) ? 'page' : undefined}
                    className="m-drawer-item state-layer"
                  >
                    <link.icon aria-hidden="true" />
                    {link.label}
                  </Link>
                ))}
              </nav>

              {/* Primary action at the foot: thumb reach, not the far corner. */}
              <div className="mt-auto border-t px-5 py-4">
                {user ? (
                  <Button variant="outline" className="w-full" onClick={handleLogout}>
                    <LogOut /> Logout
                  </Button>
                ) : (
                  <Link href="/login" onClick={closeSheet} className="block">
                    <Button className="w-full">
                      <LogIn /> Login or Sign up
                    </Button>
                  </Link>
                )}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
